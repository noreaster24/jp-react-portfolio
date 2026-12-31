import { useEffect, useRef, useState } from 'react';
import icon from './images/cogniflow-icon.webp';
import today from './images/cogniflow-today.webp';
import notes from './images/cogniflow-notes.webp';
import ask from './images/cogniflow-ask.webp';
import tasks from './images/cogniflow-tasks.webp';

const steps = [
  {
    title: 'One glance',
    text: 'A ring counts down to your next event. The rest of the day sits below it.',
    image: today,
    alt: 'Today screen: a blue ring shows 12 minutes until a budget check-in, with later events below',
  },
  {
    title: 'Notes where you need them',
    text: 'Write before, during and after a meeting. The note stays attached to it, so you never hunt for it.',
    image: notes,
    alt: 'Meeting screen: notes sorted under Before, During and After',
  },
  {
    title: 'Tasks that ask first',
    text: 'CogniFlow spots a task in your notes and offers to add it. You decide.',
    image: ask,
    alt: 'Writing screen: next to the line "Send Morgan the totals" is a small Add task button',
  },
  {
    title: "Works with Apple's apps",
    text: 'It uses the calendars already on your iPhone and syncs tasks with Reminders.',
    image: tasks,
    alt: 'Tasks screen: eight open tasks, grouped by deadline',
  },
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
          <p>iPhone app, in development</p>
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

        <p className="meta">Built in SwiftUI. Not on the App Store yet. Screens are designs with sample data.</p>
      </div>
    </section>
  );
}

export default CogniFlow;
