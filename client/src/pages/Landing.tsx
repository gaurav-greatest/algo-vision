import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="space-y-16">
      <section className="py-16 text-center">
        <p className="mb-4 text-sm font-medium uppercase tracking-widest text-brand-400">Full-Stack DSA Platform</p>
        <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-white md:text-6xl">
          Visualize, compare, and master algorithms
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
          AlgoVision combines step-by-step animations, performance analytics, personalized progress tracking,
          and community sharing — built like a real SaaS product.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to="/algorithms" className="btn-primary px-6 py-3">Explore Algorithms</Link>
          <Link to="/register" className="btn-secondary px-6 py-3">Create free account</Link>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {[
          { title: 'Interactive Visualizations', desc: '20+ algorithms with structured animation timelines.' },
          { title: 'Side-by-Side Compare', desc: 'Run two algorithms on identical input and analyze metrics.' },
          { title: 'Track Your Progress', desc: 'Dashboard, history, streaks, and topic completion.' },
        ].map((f) => (
          <div key={f.title} className="card">
            <h3 className="text-lg font-semibold text-white">{f.title}</h3>
            <p className="mt-2 text-sm text-slate-400">{f.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
