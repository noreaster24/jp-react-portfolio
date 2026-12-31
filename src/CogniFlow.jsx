import { useEffect, useRef, useState } from 'react';
import icon from './images/cogniflow-icon.webp';
import today from './images/cogniflow-today.webp';
import priorities from './images/cogniflow-priorities.webp';
import meeting from './images/cogniflow-meeting.webp';
import week from './images/cogniflow-week.webp';
import tasks from './images/cogniflow-tasks.webp';
import ipad from './images/cogniflow-ipad.webp';
import androidCoral from './images/cogniflow-android-coral.webp';
import androidGreen from './images/cogniflow-android-green.webp';
import androidViolet from './images/cogniflow-android-violet.webp';

const steps = [
  {
    title: 'One glance',
    text: 'A ring counts down to your next event. Your week rides the wave below it.',
    image: today,
    alt: 'Today screen: a blue ring shows 12 minutes until a design review, with the days of the week on a wave and three priorities below',
  },
  {
    title: 'Three priorities',
    text: 'Pick up to three goals for the week. Your tasks line up behind them.',
    image: priorities,
    alt: 'Today screen: the priority "Have the demo ready" is unfolded and shows its three tasks',
  },
  {
    title: 'Tasks that ask first',
    text: 'Each meeting has its own note. CogniFlow spots a task in it and offers to add it. You decide.',
    image: meeting,
    alt: 'Meeting note: next to the line "Ask Noor for the numbers" is a small Add task button',
  },
  {
    title: 'The whole week',
    text: 'One tap turns the wave upright and shows every day on a single screen.',
    image: week,
    alt: 'Week screen: priorities at the top, then the events of each day from Monday to the weekend',
  },
  {
    title: "Works with Apple's apps",
    text: 'It uses the calendars already on your iPhone and syncs tasks with Reminders.',
    image: tasks,
    alt: 'Tasks screen: five open tasks, grouped by deadline',
  },
];

const features = [
  { title: 'Formatted notes', text: 'Headings, lists, bold, italic and links. Markdown works as you type.' },
  { title: 'Linked notes', text: 'Type @ to link one note to another.' },
  { title: 'Dark mode', text: 'Pick dark gray or pure black.' },
  { title: 'Easy to share', text: 'Send a note, or the whole week, as one Markdown file.' },
  { title: 'Haptics', text: 'Feel a light tap when you finish a task.' },
  { title: 'Your own list', text: 'Choose which Reminders list gets your new tasks.' },
];

function CogniFlow() {
  const [active, setActive] = useState(0);
  const list = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find(({ isIntersecting }) => isIntersecting);
        if (entry) setActive(Number(entry.target.dataset.step));
      },
      { rootMargin: '-50% 0px -50% 0px' }
    );
    list.current.querySelectorAll('[data-step]').forEach((step) => observer.observe(step));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="cogniflow" className="night">
      <div className="wrap">
        <div className="app-title reveal">
          <img src={icon} width="96" height="96" alt="" />
          <p>iPhone and iPad app, in development</p>
          <h2>CogniFlow</h2>
          <p className="lead">See your next meeting, with its notes and tasks attached.</p>
        </div>

        <div className="steps" ref={list}>
          {steps.map(({ title, text, image, alt }, index) => (
            <article key={title} className={index === active ? 'step active' : 'step'}>
              <div className="step-text" data-step={index}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
              <img className="phone" src={image} width="402" height="874" alt={alt} />
            </article>
          ))}
        </div>

        <div className="feature">
          <h3 className="reveal">Now on iPad, too</h3>
          <p className="reveal">
            Your week sits beside your notes. iCloud keeps both devices in sync.
          </p>
          <img
            className="tablet reveal"
            src={ipad}
            width="1800"
            height="1241"
            loading="lazy"
            alt="CogniFlow on an iPad: the week and its priorities on the left, the note of a design review on the right"
          />
        </div>

        <div className="feature">
          <h3 className="reveal">Also new</h3>
          <ul className="feature-list">
            {features.map(({ title, text }) => (
              <li key={title} className="reveal">
                <h4>{title}</h4>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="feature">
          <p className="reveal">In development</p>
          <h3 className="reveal">Next up: Android</h3>
          <p className="reveal">
            Same ring, same week, redrawn for Android. The colors come from your wallpaper.
          </p>
          <div className="android-phones reveal">
            <img src={androidCoral} width="640" height="1421" loading="lazy" alt="CogniFlow for Android in coral" />
            <img src={androidGreen} width="640" height="1421" loading="lazy" alt="CogniFlow for Android in green" />
            <img src={androidViolet} width="640" height="1421" loading="lazy" alt="CogniFlow for Android in violet" />
          </div>
        </div>

        <p className="meta">
          The iPhone and iPad app is built in SwiftUI. Not in the App Store or on Google Play yet. Screens are
          designs with sample data.
        </p>
      </div>
    </section>
  );
}

export default CogniFlow;
