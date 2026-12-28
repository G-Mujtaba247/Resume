
import { useState } from 'react';

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const projects = [
    {
      title: "Explore Pakistan",
      category: "Travel Platform",
      description: "A destination-focused tourism platform for exploring scenic locations across Pakistan, with immersive media, curated travel discovery, and responsive user flows.",
      tags: ["React 19", "Vite", "Tailwind CSS", "Travel UX"],
      image: "https://images.unsplash.com/photo-1527004013197-933c4bb611b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      githubUrl: "https://github.com/G-Mujtaba247/tourism",
      liveUrl: ""
    },
    {
      title: "Cars & Bikes Showcase",
      category: "Vehicle Marketplace",
      description: "A modern vehicle marketplace featuring filtering, lead-generation interactions, and an AI-powered assistant for product recommendations and buyer guidance.",
      tags: ["React 19", "Tailwind CSS", "JSON Server", "Gemini API"],
      image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      githubUrl: "https://github.com/G-Mujtaba247/Cars-Bikes",
      liveUrl: ""
    },
    {
      title: "eLearning Tracker",
      category: "Education Dashboard",
      description: "A full-stack academic dashboard for tracking assignments, monitoring learner progress, and visualizing performance through role-based analytics and secure sessions.",
      tags: ["MERN Stack", "MongoDB Atlas", "Node.js", "Express", "Charts"],
      image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      githubUrl: "https://github.com/G-Mujtaba247/Student-Assignment-Tracker",
      liveUrl: ""
    }
  ];

  return (
    <section id="projects" className="section-padding bg-slate-50/70 dark:bg-dark-bg/40">
      <div className="container mx-auto">
        <div className="mb-12 md:mb-16 max-w-2xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.24em] text-brand-600 dark:text-brand-400">
            Selected work
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Recent Creations
          </h2>
          <p className="mt-4 max-w-xl text-base md:text-lg leading-relaxed text-slate-500 dark:text-slate-400">
            A selection of full-stack and frontend products focused on useful interactions, clear information, and polished experiences.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-3" aria-label="Filter projects">
          {['All', ...new Set(projects.map((project) => project.category))].map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`min-h-11 rounded-xl px-4 text-sm font-semibold transition-colors ${
                activeCategory === category
                  ? 'bg-brand-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-brand-500 hover:text-brand-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {(activeCategory === 'All'
            ? projects
            : projects.filter((project) => project.category === activeCategory)
          ).map((project, idx) => (
            <article
              key={project.title}
              className="card group flex h-full flex-col border-slate-200/80 dark:border-slate-800/80 hover:-translate-y-2"
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={`${project.title} project preview`}
                  width="600"
                  height="224"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/5 to-transparent" />
                <div className="absolute left-5 top-5 rounded-full border border-white/30 bg-slate-950/45 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                  0{idx + 1}
                </div>
                <span className="absolute bottom-5 left-5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-slate-800 shadow-lg">
                  {project.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold text-slate-800 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
                  {project.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag} 
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-slate-600 dark:border-slate-700/70 dark:bg-slate-800/60 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-auto grid grid-cols-2 gap-3 pt-6">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-bold text-slate-700 transition-all duration-200 hover:border-brand-500/50 hover:text-brand-600 hover:-translate-y-0.5 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:border-brand-400/50 dark:hover:text-brand-400"
                  >
                    <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                    Code
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-600 px-3 text-sm font-bold text-white shadow-md shadow-brand-500/20 transition-all duration-200 hover:bg-brand-700 hover:-translate-y-0.5"
                    >
                      Live demo
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7"></path><path d="M7 7h10v10"></path></svg>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
