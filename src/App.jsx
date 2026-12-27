
import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import Biography from './pages/Biography'
import Leadership from './pages/Leadership'
import Activities from './pages/Activities'
import Media from './pages/Media'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'

import './App.css'

function App() {
  const [language, setLanguage] = useState('en')

  return (
    <BrowserRouter>
      <div className="site-shell" id="top">

        <Navbar
          language={language}
          setLanguage={setLanguage}
        />

        <Routes>
          <Route
            path="/"
            element={<Home language={language} />}
          />

          <Route
            path="/biography"
            element={<Biography language={language} />}
          />

          <Route
            path="/leadership"
            element={<Leadership language={language} />}
          />

          <Route
            path="/activities"
            element={<Activities language={language} />}
          />

          <Route
            path="/media"
            element={<Media language={language} />}
          />

          <Route
            path="/gallery"
            element={<Gallery language={language} />}
          />

          <Route
            path="/contact"
            element={<Contact language={language} />}
          />
        </Routes>

        <Footer language={language} />

      </div>
    </BrowserRouter>
  )
}

export default App
