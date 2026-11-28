import data from '../data/dsa-course.json';
import type { Track } from '../types';
export const DSA_TRACK_ID = 'dsa-striver-a2z';
export interface DsaLesson {
  videoId: string; sourceTitle: string; creator: string; sourceUrl: string;
  sectionId: string; level: string; focus: string; optional: boolean;
  readings: {title:string;url:string;publisher:string}[];
  practiceIds: string[];
  clip: {start:number;end:number;evidence:string} | null;
  slides: {lecture:number;startPage:number;endPage:number;file:string}[];
}
export const dsaCourse = data as unknown as {track:Track;lessons:Record<string,DsaLesson>;lessonOrder:string[];sourceGuide:string;sourceNotes:string};
export function dsaLesson(trackId:string,videoId?:string) {
  return trackId===DSA_TRACK_ID && videoId ? dsaCourse.lessons[videoId] : undefined;
}
