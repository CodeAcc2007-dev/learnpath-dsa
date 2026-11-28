import type { Track, StreakLog, PracticeItem } from './types';
export const KEY='learnpath:dsa-video:2';
export interface Progress {
 version:2; videos:Record<string,boolean>; practice:Record<string,boolean>;
 units:Record<string,string>; streaks:StreakLog[]; extras:PracticeItem[];
}
export function emptyProgress():Progress{return {version:2,videos:{},practice:{},units:{},streaks:[],extras:[]};}
const object=(x:unknown):x is Record<string,unknown>=>Boolean(x)&&typeof x==='object'&&!Array.isArray(x);
export function parseProgress(raw:string,track:Track):Progress {
 const x:unknown=JSON.parse(raw);
 if(!object(x)||x.version!==2||!object(x.videos)||!object(x.practice)||!object(x.units)||!Array.isArray(x.streaks)||!Array.isArray(x.extras))throw new Error('Saved DSA progress has an unsupported format. It has not been overwritten.');
 const p=emptyProgress(),videoIds=new Set(track.playlists.flatMap(p=>p.videos.map(v=>v.id))),unitIds=new Set(track.units.map(u=>u.id)),practiceIds=new Set(track.units.flatMap(u=>u.practice_items.map(i=>i.id)));
 for(const [k,v]of Object.entries(x.videos)){if(!videoIds.has(k)||typeof v!=='boolean')throw new Error('Unknown saved lesson.');p.videos[k]=v;}
 for(const [k,v]of Object.entries(x.units)){if(!unitIds.has(k)||typeof v!=='string'||!['available','in_progress','done','locked'].includes(v))throw new Error('Unknown saved section.');p.units[k]=v;}
 for(const e of x.extras){if(!object(e)||typeof e.id!=='string'||!e.id.startsWith('custom-')||typeof e.unit_id!=='string'||!unitIds.has(e.unit_id)||typeof e.title!=='string'||e.title.length>300||typeof e.url!=='string'||!safeUrl(e.url)||typeof e.source_note!=='string'||e.source_note.length>2000||typeof e.completed!=='boolean')throw new Error('Invalid saved extra resource.');const item={id:e.id,unit_id:e.unit_id,title:e.title,url:e.url,source_note:e.source_note,completed:e.completed,kind:'external' as const};p.extras.push(item);practiceIds.add(item.id);}
 for(const [k,v]of Object.entries(x.practice)){if(!practiceIds.has(k)||typeof v!=='boolean')throw new Error('Unknown saved practice.');p.practice[k]=v;}
 for(const e of x.streaks){if(!object(e)||typeof e.id!=='string'||e.track_id!==track.id||typeof e.date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(e.date)||typeof e.minutes_logged!=='number'||!Number.isInteger(e.minutes_logged)||e.minutes_logged<0||e.minutes_logged>1440||typeof e.completed!=='boolean')throw new Error('Invalid saved study log.');p.streaks.push({id:e.id,track_id:track.id,date:e.date,minutes_logged:e.minutes_logged,completed:e.completed});}
 return p;
}
export function safeUrl(s:string){try{return new URL(s).protocol==='https:';}catch{return false;}}
export function applyProgress(source:Track,p:Progress):Track {
 const t=structuredClone(source);
 for(const pl of t.playlists)for(const v of pl.videos)v.completed=p.videos[v.id]||false;
 for(const u of t.units){u.status=(p.units[u.id]||'available') as typeof u.status;u.practice_items.push(...p.extras.filter(e=>e.unit_id===u.id));for(const q of u.practice_items)q.completed=p.practice[q.id]||false;}
 t.streaks=structuredClone(p.streaks);t.total_minutes=t.streaks.reduce((n,s)=>n+s.minutes_logged,0);
 const days=new Map(t.streaks.map(s=>[s.date,s]));const d=new Date();const local=(d:Date)=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
 const today=days.get(local(d));
 if(!today||(!today.completed&&today.minutes_logged<t.target_minutes_per_day))d.setDate(d.getDate()-1);let count=0;
 while(true){const s=days.get(local(d));if(!s||(!s.completed&&s.minutes_logged<t.target_minutes_per_day))break;count++;d.setDate(d.getDate()-1);}t.current_streak=count;
 return t;
}
export function toggleVideo(p:Progress,track:Track,id:string):Progress {
 if(!track.playlists.some(pl=>pl.videos.some(v=>v.id===id)))throw new Error('Unknown lesson.');
 const n=structuredClone(p);n.videos[id]=!n.videos[id];const u=track.units.find(u=>u.video_ids.includes(id));
 if(u)n.units[u.id]=u.video_ids.every(id=>n.videos[id])?'done':u.video_ids.some(id=>n.videos[id])?'in_progress':'available';return n;
}
export function togglePractice(p:Progress,track:Track,unit:string,id:string):Progress {
 if(!track.units.some(u=>u.id===unit&&(u.practice_items.some(q=>q.id===id)||p.extras.some(e=>e.unit_id===unit&&e.id===id))))throw new Error('Unknown practice item.');
 return {...p,practice:{...p.practice,[id]:!p.practice[id]}};
}
