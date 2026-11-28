import {useEffect,useState} from 'react';
import {Navbar} from './components/Navbar';
import {LearningDashboard} from './components/LearningDashboard';
import {UdemyCoursePlayer} from './components/UdemyCoursePlayer';
import {WorkspaceViews} from './components/WorkspaceViews';
import {LogStreakModal} from './components/LogStreakModal';
import type {Track} from './types';
import {fetchTracks,toggleVideoCompleted,togglePracticeItem,updateUnitStatus,addPracticeItem,logStreak} from './api';
export function App(){
 const [tracks,setTracks]=useState<Track[]>([]),[view,setView]=useState(()=>window.location.hash.slice(1)||'learning'),[error,setError]=useState(''),[loading,setLoading]=useState(true),[logTrack,setLogTrack]=useState<Track|null>(null);
 const load=async()=>{try{setTracks(await fetchTracks());setError('');}catch(e){setError(e instanceof Error?e.message:'Progress could not be read.');}finally{setLoading(false);}};
 useEffect(()=>{void load();const sync=()=>setView(window.location.hash.slice(1)||'learning');window.addEventListener('hashchange',sync);return()=>window.removeEventListener('hashchange',sync);},[]);
 const track=view.startsWith('course/')?tracks.find(t=>t.id===view.slice(7)):undefined;
 const select=(t:Track)=>{window.location.hash='course/'+t.id;};
 const change=async(fn:()=>Promise<unknown>)=>{try{await fn();await load();}catch(e){setError(e instanceof Error?e.message:'The change could not be saved.');throw e;}};
 const locked=async()=>{throw new Error('The course sources are already curated; no AI service or playlist import is used.');};
 const log=(minutes:number,date:string)=>change(()=>logStreak(logTrack?.id||track!.id,minutes,date));
 return <div className={`app-shell ${track?'player-shell':''}`}>
  <a className="skip-link" href="#main-content" onClick={e=>{e.preventDefault();document.getElementById('main-content')?.focus();}}>Skip to content</a>
  {!track&&<Navbar tracks={tracks} view={view} readOnlyCatalog onOpenCreateTrack={()=>{}}/>}
  <main id="main-content" tabIndex={-1} className="app-main">
   {!track&&<div className="topbar"><span>LearnPath <span className="breadcrumb-separator">/</span> DSA edition</span><time>{new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}</time></div>}
   {error&&<div className="error-banner" role="alert">{error}<button className="btn btn-ghost" onClick={()=>void load()}>Retry</button></div>}
   {loading?<div className="empty-state" role="status">Loading your course…</div>:!tracks.length?<div className="empty-state"><h2>Progress could not be loaded</h2><p>The saved data has been left untouched. Try another browser profile if this browser blocks local storage.</p></div>:track?<UdemyCoursePlayer key={track.id} track={track} allTracks={tracks} onBack={()=>{window.location.hash='learning';}} onRefreshTrack={load} onToggleVideoCompleted={id=>change(()=>toggleVideoCompleted(id))} onUpdateUnitStatus={(id,s)=>change(()=>updateUnitStatus(id,s))} onAddPracticeItem={(id,item)=>change(()=>addPracticeItem(id,item))} onTogglePracticeItem={(u,id)=>change(()=>togglePracticeItem(u,id))} onAddPlaylist={locked} onLogStreak={log} onRecluster={locked} onSuggestProjects={locked}/>:['practice','activity'].includes(view)?<WorkspaceViews view={view} tracks={tracks} onSelect={select} onLogTime={setLogTrack} onTogglePractice={(u,id)=>change(()=>togglePracticeItem(u,id))}/>:<LearningDashboard tracks={tracks} readOnlyCatalog onCreate={()=>{}} onSelect={select} onLogTime={setLogTrack} onEdit={()=>{}} onDelete={()=>{}}/>}
  </main>
  {logTrack&&<LogStreakModal track={logTrack} onClose={()=>setLogTrack(null)} onSubmit={log}/>}
 </div>;
}
