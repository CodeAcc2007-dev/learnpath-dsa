import { ExternalLink, BookOpen } from 'lucide-react';
import type { DsaLesson } from '../lib/dsa';

export function DsaLessonResources({lesson}:{lesson:DsaLesson}) {
  const base=import.meta.env.BASE_URL;
  return <div className="dsa-reading-material">
    <h3>Reading material for this lesson</h3>
    <p className="empty-copy">Read the original GeeksforGeeks explanation and use its C++ examples.</p>
    {lesson.readings.map(r=><div className="resource-row" key={r.url}><BookOpen size={19}/><div><a href={r.url} target="_blank" rel="noreferrer">{r.title}<ExternalLink size={15}/></a><p>{r.publisher} · original article</p></div></div>)}
    {lesson.slides.length>0 && <><h3 className="dsa-resource-heading">Optional CS101 support</h3>{lesson.slides.map((s,i)=><div className="resource-row" key={i}><BookOpen size={19}/><div><a href={`${base}slides/${encodeURIComponent(s.file)}#page=${s.startPage}`} target="_blank" rel="noreferrer">Lecture {s.lecture} · PDF pages {s.startPage}–{s.endPage}<ExternalLink size={15}/></a><p>Your original handout; supporting background, not a replacement for the video.</p></div></div>)}</>}
    <div className="resource-row"><div><a href={`${base}course/study-plan.md`} target="_blank" rel="noreferrer">Study sequence and question links<ExternalLink size={15}/></a><p>One suggested session per lesson. Add a revision session after every six lessons and split longer work as needed.</p></div></div>
  </div>
}
