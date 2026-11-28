import {dsaCourse} from './lib/dsa';
import {KEY,emptyProgress,parseProgress,applyProgress,toggleVideo,togglePractice,safeUrl} from './local-progress';
import type {Progress} from './local-progress';
import type {PracticeItem,StreakLog} from './types';
function read(){const raw=localStorage.getItem(KEY);return raw?parseProgress(raw,dsaCourse.track):emptyProgress();}
function save(p:Progress){try{localStorage.setItem(KEY,JSON.stringify(p));}catch{throw new Error('Your browser could not save progress. Allow local storage before recording this change.');}}
export async function fetchTracks(){return [applyProgress(dsaCourse.track,read())];}
export async function toggleVideoCompleted(id:string){const p=toggleVideo(read(),dsaCourse.track,id);save(p);return {id,completed:p.videos[id]};}
export async function togglePracticeItem(unit:string,id:string){const p=togglePractice(read(),dsaCourse.track,unit,id);save(p);}
export async function updateUnitStatus(id:string,status:string){if(!dsaCourse.track.units.some(u=>u.id===id)||!['available','in_progress','done','locked'].includes(status))throw new Error('Unknown section or status.');const p=read();p.units[id]=status;save(p);}
export async function addPracticeItem(unit:string,item:{title:string;url:string;source_note?:string}){
 if(!dsaCourse.track.units.some(u=>u.id===unit)||!item.title.trim()||item.title.length>300||!safeUrl(item.url)||(item.source_note?.length||0)>2000)throw new Error('Use a valid title and HTTPS resource link.');
 const p=read();const extra:PracticeItem={id:'custom-'+crypto.randomUUID(),unit_id:unit,kind:'external',title:item.title.trim(),url:item.url,source_note:item.source_note||'',completed:false};p.extras.push(extra);save(p);return extra;
}
export async function logStreak(trackId:string,minutes:number,date:string){
 if(trackId!==dsaCourse.track.id||!Number.isInteger(minutes)||minutes<1||minutes>1440||!/^\d{4}-\d{2}-\d{2}$/.test(date))throw new Error('Enter a valid date and 1–1440 minutes.');
 const p=read();const prior=p.streaks.find(s=>s.date===date);if(prior){if(prior.minutes_logged+minutes>1440)throw new Error('A day cannot contain more than 1440 logged minutes.');prior.minutes_logged+=minutes;prior.completed=prior.minutes_logged>=dsaCourse.track.target_minutes_per_day;}
 else {const s:StreakLog={id:'study-'+crypto.randomUUID(),track_id:trackId,date,minutes_logged:minutes,completed:minutes>=dsaCourse.track.target_minutes_per_day};p.streaks.push(s);}save(p);
}
