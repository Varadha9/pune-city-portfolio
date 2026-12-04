import { useState } from 'react';
import { Compass, MessageSquare, ShieldCheck, Sparkles } from 'lucide-react';

const steps = [
  {
    title: 'Reflect',
    stack: 'React',
    icon: MessageSquare,
    detail: 'A user writes a reflection in the chat interface. The React client sends it with the user’s session token.',
  },
  {
    title: 'Validate',
    stack: 'Express + JWT',
    icon: ShieldCheck,
    detail: 'The Express API verifies the token, validates the input, and forwards the message to the analysis service.',
  },
  {
    title: 'Analyze',
    stack: 'FastAPI + NLP',
    icon: Sparkles,
    detail: 'The Python service analyzes sentiment and behavioral signals, then uses the LLM integration to generate a coaching response. Profiles and conversation history are stored in MongoDB.',
  },
  {
    title: 'Explore careers',
    stack: 'Big Five + Ikigai',
    icon: Compass,
    detail: 'The recommendation flow uses the evolving profile to explain how potential career paths relate to the user’s interests, skills, and values.',
  },
];

export default function ElevareCaseStudy() {
  const [selected, setSelected] = useState(0);
  const step = steps[selected];

  return (
    <div className="elevare-study">
      <div className="elevare-context">
        <section>
          <h3>The problem</h3>
          <p>A one-time quiz captures a snapshot. ELEVARE builds a profile from repeated reflections and uses it to explain career recommendations over time.</p>
        </section>
        <section>
          <h3>My role</h3>
          <p>I built JWT-secured REST APIs for profiles, assessments, career paths, and sessions, and managed the project’s sprints in Jira.</p>
        </section>
      </div>
      <section className="elevare-flow" aria-labelledby="elevare-flow-title">
        <h3 id="elevare-flow-title">How a reflection becomes a recommendation</h3>
        <p>Select a step to trace the architecture.</p>
        <ol className="elevare-steps" aria-label="Architecture steps">
          {steps.map(({ title, stack, icon: Icon }, index) => (
            <li key={title}>
              <button type="button" aria-pressed={index === selected} aria-controls="elevare-step-detail"
                onClick={() => setSelected(index)}>
                <Icon size={18} aria-hidden="true" />
                <span>{title}</span>
                <small>{stack}</small>
              </button>
            </li>
          ))}
        </ol>
        <div id="elevare-step-detail" className="elevare-step-detail" aria-live="polite">
          <h4>{step.title}</h4>
          <p>{step.detail}</p>
        </div>
      </section>
    </div>
  );
}
