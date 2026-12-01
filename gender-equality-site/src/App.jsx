import heroImg from './assets/launchpicture.png'
import './App.css'
import SiteContent from './SiteContent.jsx'

function App() {
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <h1>Gender and Sexuality Equality in Schools</h1>
          <nav aria-label="Main navigation">
            <a href="#issues">The Issues</a>
            <a href="#changes">What Schools Can Change</a>
            <a href="#progress">Measuring Progress</a>
            <a href="#sources">Sources</a>
          </nav>
        </div>
      </header>

      <div className="page-hero">
        <img src={heroImg} alt="" />
        <a className="hero-link" href="#intro">Explore the topic ↓</a>
      </div>

      <main>
        <SiteContent />
      </main>
    </>
  )
}

export default App