import Reveal from './Reveal.jsx';

export default function SectionHeading({ label, title, text, light = false }) {
  return (
    <Reveal className="mb-10">
      <span className="mb-2 flex items-center gap-3 font-semibold text-accent">
        <span className="h-[3px] w-9 rounded bg-accent" />
        {label}
      </span>
      <h2 className={`mb-3 text-3xl font-extrabold md:text-5xl ${light ? 'text-white' : 'text-navy'}`}>{title}</h2>
      {text && <p className={`max-w-xl text-lg ${light ? 'text-white/80' : 'text-mute'}`}>{text}</p>}
    </Reveal>
  );
}
