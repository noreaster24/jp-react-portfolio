import { projects } from './projects';
import memoji from './images/memoji.jpeg';
import cogniflowIcon from './images/cogniflow-icon.webp';
import cogniflowToday from './images/cogniflow-today.webp';

const email = 'josephporrazzo@gmail.com';

function App() {
  return (
    <>
      <header className="site-header wrap">
        <a className="site-name" href="#top">Joe Porrazzo</a>
        <nav aria-label="Main">
          <a href="#cogniflow">CogniFlow</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero wrap">
          <img src={memoji} width="160" height="160" alt="Memoji of Joe, with glasses and a beard" />
          <h1>Hi, I'm Joe. I manage products by day and build my own on the side.</h1>
          <p>
            My focus is new product development, and I'm always looking to learn new
            technologies. Right now, I'm building an iPhone app called CogniFlow.
          </p>
          <a className="button" href="#cogniflow">See CogniFlow</a>
        </section>

        <section id="cogniflow" className="band">
          <div className="app wrap">
            <div>
              <div className="app-title">
                <img src={cogniflowIcon} width="64" height="64" alt="" />
                <div>
                  <h2>CogniFlow</h2>
                  <p className="meta">iPhone app, in development</p>
                </div>
              </div>
              <p className="lead">See your next meeting, with its notes and tasks attached.</p>
              <dl>
                <dt>One glance</dt>
                <dd>A ring counts down to your next event. The rest of the day sits below it.</dd>
                <dt>Notes where you need them</dt>
                <dd>A meeting's note stays attached to it, so you never hunt for it.</dd>
                <dt>Tasks that ask first</dt>
                <dd>CogniFlow spots a task in your notes and offers to add it. You decide.</dd>
                <dt>Works with Apple's apps</dt>
                <dd>It uses the calendars already on your iPhone and syncs tasks with Reminders.</dd>
              </dl>
              <p className="meta">Designed and built by me in SwiftUI. Not on the App Store yet.</p>
            </div>
            <figure>
              <img
                src={cogniflowToday}
                width="402"
                height="874"
                alt="CogniFlow's Today screen: a blue ring shows 12 minutes until a budget check-in, with its notes and later events below"
              />
              <figcaption className="meta">Design of the Today screen, with sample data</figcaption>
            </figure>
          </div>
        </section>

        <section id="projects" className="wrap">
          <h2>Where I started</h2>
          <p>Projects from my full-stack web development bootcamp at the University of Arizona in 2021.</p>
          <ul className="projects">
            {projects.map(({ title, description, tags, source, demo }) => (
              <li key={title}>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <p className="meta">{tags.join(', ')}</p>
                </div>
                <div className="project-links">
                  {demo && <a href={demo} aria-label={`${title} demo`}>Demo</a>}
                  <a href={source} aria-label={`${title} source code`}>Code</a>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="band">
          <div className="wrap">
            <h2>Say hello</h2>
            <p>Have a product idea, or a question about CogniFlow? I'd like to hear it.</p>
            <ul className="contact-links">
              <li><a href={`mailto:${email}`}>{email}</a></li>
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
