import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Legal from './pages/Legal.jsx'
import { useRoute, useScrollOnRoute } from './router.jsx'

export default function App() {
  const route = useRoute()
  useScrollOnRoute(route)

  const page = route.path === '/legal' ? <Legal /> : <Home />

  return (
    <div className="site">
      <Header />
      {page}
      <Footer />
    </div>
  )
}
