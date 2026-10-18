import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { SiteLayout } from './components/layout/SiteLayout'
import { About } from './pages/About/About'
import { Contact } from './pages/Contact/Contact'
import { Couples } from './pages/Couples/Couples'
import { Home } from './pages/Home/Home'
import { NotBuilt } from './pages/NotBuilt'
import { Portraits } from './pages/Portraits/Portraits'
import { Weddings } from './pages/Weddings/Weddings'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/weddings" element={<Weddings />} />
          <Route path="/couples" element={<Couples />} />
          <Route path="/portraits" element={<Portraits />} />
          <Route path="*" element={<NotBuilt />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
