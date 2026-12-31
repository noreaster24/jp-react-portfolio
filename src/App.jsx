import CogniFlow from './CogniFlow';
import Ring from './Ring';
import Wave from './Wave';
import { projects } from './projects';
import memoji from './images/memoji.webp';

const email = 'josephporrazzo@gmail.com';

function App() {
  return (
    <>
      <header className="site-header">
        <nav aria-label="Main">
          <a className="site-name" href="#top">Joe Porrazzo</a>
          <a href="#cogniflow">CogniFlow</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section id="top" className="sky">
          <div className="hero wrap">
            <div className="hero-text">
              <h1>Hi, I'm Joe.</h1>
              <p className="lead">I manage products by day and build my own on the side.</p>
              <p>
                My focus is new product development, and I'm always looking to learn new
                technologies. Right now, I'm building CogniFlow, an app for iPhone and iPad, with an
                Android version on the way.
              </p>
              <a className="button" href="#cogniflow">See CogniFlow</a>
            </div>
            <div className="hero-ring">
              <Ring />
              <img src={memoji} width="216" height="285" alt="Memoji of Joe, with glasses and a beard" />
            </div>
          </div>
          <Wave className="wave-page" />
        </section>

        <Wave className="wave-night" />
        <CogniFlow />
        <Wave className="wave-dawn" />

        <section id="projects">
          <div className="wrap">
            <h2 className="reveal">Where I started</h2>
            <p className="lead reveal">
              Projects from my full-stack web development bootcamp at the University of Arizona in 2021.
            </p>
            <ul className="projects">
              {projects.map(({ title, description, tags, source, demo }) => (
                <li key={title} className="reveal">
                  <div className="card">
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <p className="meta">{tags.join(', ')}</p>
                    <div className="project-links">
                      {demo && <a href={demo} aria-label={`${title} demo`}>Demo</a>}
                      <a href={source} aria-label={`${title} source code`}>Code</a>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Wave className="wave-water" />
        <section id="contact" className="water">
          <div className="wrap">
            <h2 className="reveal">Say hello</h2>
            <p className="lead reveal">Have a product idea, or a question about CogniFlow? I'd like to hear it.</p>
            <a className="button" href={`mailto:${email}`}>{email}</a>
            <ul className="contact-links">
              <li><a href="https://www.linkedin.com/in/joe-porrazzo-48325254/">LinkedIn</a></li>
              <li><a href="https://github.com/noreaster24">GitHub</a></li>
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}

export default App;
