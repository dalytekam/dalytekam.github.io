import { useEffect, useState } from 'react'
import { fetchContent } from './api/content'
import About from './components/About'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Skills from './components/Skills'
import savedContent from './data/content.json'

function App() {
  const [content, setContent] = useState(savedContent)

  useEffect(() => {
    fetchContent()
      .then(setContent)
      .catch(() => {
        // The saved content is already on the page, so visitors need no message.
      })
  }, [])

  return (
    <>
      <Header />
      <main>
        <Hero jobs={content.experiences} today={content.savedOn} />
        <About />
        <Experience jobs={content.experiences} />
        <Projects projects={content.projects} />
        <Skills />
      </main>
      <Contact />
    </>
  )
}

export default App
