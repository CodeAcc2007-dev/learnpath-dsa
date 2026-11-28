import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
const root=new URL('../',import.meta.url),c=JSON.parse(readFileSync(new URL('src/data/dsa-course.json',root)));
const sources=JSON.parse(readFileSync(new URL('scripts/source-videos.json',root))),bySource=new Map(sources.videos.map(v=>[v.id,v]));
const t=c.track,videos=t.playlists.flatMap(p=>p.videos),byId=new Map(videos.map(v=>[v.id,v]));
assert.equal(t.id,'dsa-striver-a2z');assert.equal(t.projects.length,0);assert.equal(t.streaks.length,0);assert.equal(videos.length,byId.size);
assert.deepEqual(t.units.flatMap(u=>u.video_ids),c.lessonOrder);
const lc=new Set(),gfg=new Set(),keys=new Set();
for(const p of t.playlists){assert.equal(p.channel_name,'take U forward');assert.equal(p.video_count,p.videos.length);}
for(const u of t.units){
 assert(/^(Beginner|Intermediate|Advanced) · /.test(u.title));
 for(const id of u.video_ids){const v=byId.get(id),l=c.lessons[id];assert(v&&l);assert.equal(l.sectionId,u.id);const s=bySource.get(v.youtube_video_id);assert(s);assert.equal(s.creator,'take U forward');assert.equal(v.title,s.title);assert.equal(v.duration_s,s.duration);assert.equal(v.completed,false);assert(l.readings.length);
  for(const r of l.readings){const url=new URL(r.url);assert.equal(url.protocol,'https:');assert.equal(url.hostname,'www.geeksforgeeks.org');}
  if(l.clip){assert(l.clip.start>=0&&l.clip.end>l.clip.start&&l.clip.end<=v.duration_s);assert(s.chapters.some(ch=>ch.start_time===l.clip.start));assert(s.chapters.some(ch=>ch.end_time===l.clip.end));}
  for(const q of l.practiceIds)assert(u.practice_items.some(p=>p.id===q));
 }
 for(const p of u.practice_items){assert(!keys.has(p.id));keys.add(p.id);assert.equal(p.completed,false);const url=new URL(p.url);assert.equal(url.protocol,'https:');if(url.hostname==='leetcode.com')lc.add(p.url);else{assert.equal(url.hostname,'www.geeksforgeeks.org');assert(url.pathname.startsWith('/problems/'));gfg.add(p.url);}}
}
assert.equal(videos.length,c.counts.lessons);assert.equal(t.units.length,c.counts.sections);assert.equal(lc.size,c.counts.uniqueLeetCode);assert.equal(gfg.size,c.counts.gfgPractice);
const slides=JSON.parse(readFileSync(new URL('docs/slides-manifest.json',root)));
for(const s of slides){const p=new URL('public/slides/'+s.file,root);assert(existsSync(p));assert.equal(createHash('sha256').update(readFileSync(p)).digest('hex'),s.sha256);}
for(const bad of ['src/dsa/DsaCourse.tsx','scripts/lesson_notes.py','src/data/ml-readings.json','src/components/PersonalCoursePlayer.tsx','src/components/MLPractice.tsx','learnpath.db','.env'])assert(!existsSync(new URL(bad,root)),`Excluded personal/rejected file exists: ${bad}`);
assert(!/https?:\/\/[^\s]*:8000|fetch\(/.test(readFileSync(new URL('src/api.ts',root),'utf8')),'Standalone must not call the personal API');
console.log(`Source course passed: ${videos.length} Striver lessons, ${t.units.length} sections, ${lc.size} unique LeetCode + ${gfg.size} verified public GFG exercises, ${slides.length} original handouts.`);
