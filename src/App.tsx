import { useEffect } from 'react'
import { stopSpeaking } from './audio/speech.ts'
import Collection from './screens/Collection.tsx'
import Home from './screens/Home.tsx'
import LevelMap from './screens/LevelMap.tsx'
import Play from './screens/Play.tsx'
import Profile from './screens/Profile.tsx'
import TopicMap from './screens/TopicMap.tsx'
import { TabBar } from './ui/TabBar.tsx'
import { useRoute } from './ui/router.ts'

export default function App() {
  const route = useRoute()
  const path = route.join('/')
  useEffect(() => { stopSpeaking() }, [path])

  const [screen, a, b] = route
  if (screen === 'play') return <div className="app"><Play key={path} topicId={a} levelId={b} /></div>
  if (screen === 'review') return <div className="app"><Play key={path} /></div>
  const page =
    screen === 'topics' ? <TopicMap />
    : screen === 'topic' ? <LevelMap topicId={a} />
    : screen === 'words' ? <Collection />
    : screen === 'me' ? <Profile />
    : <Home />
  return <div className="app">{page}<TabBar current={screen === 'topic' ? 'topics' : screen} /></div>
}
