import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {emptyProgress,parseProgress,applyProgress,toggleVideo,togglePractice,safeUrl} from '../src/local-progress.ts';
const catalog=JSON.parse(readFileSync(new URL('../src/data/dsa-course.json',import.meta.url),'utf8'));
const track=catalog.track, first=track.units[0], id=first.video_ids[0];
test('video completion and undo update its section without completing practice',()=>{
 let p=emptyProgress();for(const id of first.video_ids)p=toggleVideo(p,track,id);
 assert.equal(p.units[first.id],'done');assert.deepEqual(p.practice,{});
 p=toggleVideo(p,track,id);assert.equal(p.units[first.id],'in_progress');assert.equal(applyProgress(track,p).playlists.flatMap((p:any)=>p.videos).find((v:any)=>v.id===id).completed,false);
 for(const other of first.video_ids.filter((x:string)=>x!==id))p=toggleVideo(p,track,other);
 assert.equal(p.units[first.id],'available');
});
test('practice completion does not mark its video complete and validates section ownership',()=>{
 const q=first.practice_items[0],p=togglePractice(emptyProgress(),track,first.id,q.id);
 assert.equal(p.practice[q.id],true);assert.deepEqual(p.videos,{});
 assert.throws(()=>togglePractice(p,track,track.units[1].id,q.id));
});
test('separate assigned chapters of the same source retain separate completion',()=>{
 const vectors='dsa-striver-a2z-video-stl-vectors',heap='dsa-striver-a2z-video-stl-priority';
 const p=toggleVideo(emptyProgress(),track,vectors);assert.equal(p.videos[heap],undefined);
 assert.equal(catalog.lessons[vectors].videoId,catalog.lessons[heap].videoId);
 assert.notDeepEqual(catalog.lessons[vectors].clip,catalog.lessons[heap].clip);
});
test('stored progress round-trips without mutating the original curriculum',()=>{
 const p=toggleVideo(emptyProgress(),track,id);const parsed=parseProgress(JSON.stringify(p),track);const rendered=applyProgress(track,parsed);
 assert.equal(rendered.playlists.flatMap((p:any)=>p.videos).find((v:any)=>v.id===id).completed,true);
 assert.equal(track.playlists.flatMap((p:any)=>p.videos).find((v:any)=>v.id===id).completed,false);
 assert.deepEqual(parsed,p);
});
test('corrupt, unrelated and prototype-named saved fields are rejected',()=>{
 const p=emptyProgress();
 for(const v of [{...p,version:1},{...p,videos:{unknown:true}},{...p,units:{[first.id]:'invented'}},{...p,practice:{unknown:true}},{...p,streaks:[{id:'x',track_id:'another-course',date:'2026-11-28',minutes_logged:2,completed:false}]}])assert.throws(()=>parseProgress(JSON.stringify(v),track));
 assert.throws(()=>parseProgress('{',track));assert.throws(()=>parseProgress('{"version":2,"videos":{"__proto__":true},"practice":{},"units":{},"streaks":[],"extras":[]}',track));assert.deepEqual(p,emptyProgress());
});
test('extra practice is restricted to valid sections and safe HTTPS links',()=>{
 for(const s of ['javascript:alert(1)','data:text/html,hi','http://example.com'])assert.equal(safeUrl(s),false);
 assert.equal(safeUrl('https://leetcode.com/problems/two-sum/'),true);
 const p=emptyProgress();p.extras.push({id:'custom-extra',unit_id:first.id,kind:'external',title:'My reference',url:'https://example.com/',source_note:'',completed:false});
 const parsed=parseProgress(JSON.stringify(p),track);assert(applyProgress(track,parsed).units[0].practice_items.some((x:any)=>x.id==='custom-extra'));
 assert.throws(()=>parseProgress(JSON.stringify({...p,extras:[{...p.extras[0],url:'javascript:alert(1)'}]}),track));
});
test('study time and streaks derive from this course alone',()=>{
 const p=emptyProgress(),now=new Date(),yesterday=new Date();yesterday.setDate(now.getDate()-1);
 const fmt=(d:Date)=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
 p.streaks=[now,yesterday].map((d,i)=>({id:'study-'+i,track_id:track.id,date:fmt(d),minutes_logged:120,completed:true}));
 const t=applyProgress(track,p);assert.equal(t.total_minutes,240);assert.equal(t.current_streak,2);
 p.streaks[0].completed=false;p.streaks[0].minutes_logged=20;
 assert.equal(applyProgress(track,p).current_streak,1);
});
