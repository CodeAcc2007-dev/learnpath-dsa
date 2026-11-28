"""Allowlisted export of shared UI; never exports a personal backend, data or ML resources."""
from pathlib import Path
import argparse,shutil
ROOT=Path(__file__).resolve().parents[1]
FILES=['types.ts','index.css','lib/learning.ts','lib/youtube.ts','lib/dsa.ts',
 'components/Navbar.tsx','components/LearningDashboard.tsx','components/TrackCard.tsx',
 'components/CourseArtwork.tsx','components/WorkspaceViews.tsx','components/UdemyCoursePlayer.tsx',
 'components/VideoPlayerFacade.tsx','components/DsaLessonResources.tsx','components/AddPracticeModal.tsx',
 'components/AddPlaylistModal.tsx','components/LogStreakModal.tsx',
 'components/ui/sidebar-light.tsx','components/ui/tabs.tsx','components/ui/dialog.tsx']
def sync(source):
    for name in FILES:
        src=source/name;dest=ROOT/'src'/name;dest.parent.mkdir(parents=True,exist_ok=True)
        text=src.read_text()
        if any(term in text for term in ['ml-readings.json','from "./MLPractice"','from "./CourseReadings"']):raise ValueError(f'Personal-only resource imported by {name}')
        shutil.copyfile(src,dest)
    print(f'Copied {len(FILES)} shared source files, no personal course data or backend.')
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--source',type=Path,required=True);sync(p.parse_args().source)
