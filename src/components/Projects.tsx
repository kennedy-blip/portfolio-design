const projects = [
  {
    title: 'E-Commerce Platform',
    description:
      'A full-featured online store with cart functionality, payment integration, and admin dashboard.',
    image: '🛒',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    color: 'from-violet-500 to-purple-600',
    link: '#',
    github: '#',
  },
  {
    title: 'Task Management App',
    description:
      'A collaborative project management tool with real-time updates and team features.',
    image: '✅',
    tags: ['Next.js', 'TypeScript', 'MongoDB', 'Socket.io'],
    color: 'from-indigo-500 to-blue-600',
    link: '#',
    github: '#',
  },
  {
    title: 'AI Content Generator',
    description:
      'An AI-powered platform for generating marketing copy, blog posts, and social media content.',
    image: '🤖',
    tags: ['Python', 'FastAPI', 'OpenAI', 'React'],
    color: 'from-emerald-500 to-teal-600',
    link: '#',
    github: '#',
  },
  {
    title: 'Finance Dashboard',
    description:
      'A comprehensive financial tracking dashboard with charts, reports, and budget planning.',
    image: '📊',
    tags: ['Vue.js', 'D3.js', 'Express', 'MySQL'],
    color: 'from-orange-500 to-amber-600',
    link: '#',
    github: '#',
  },
  {
    title: 'Social Media App',
    description:
      'A modern social platform with posts, stories, messaging, and real-time notifications.',
    image: '💬',
    tags: ['React Native', 'Firebase', 'Redux', 'Node.js'],
    color: 'from-pink-500 to-rose-600',
    link: '#',
    github: '#',
  },
  {
    title: 'Learning Management System',
    description:
      'An educational platform with courses, quizzes, progress tracking, and certificates.',
    image: '📚',
    tags: ['Next.js', 'Prisma', 'PostgreSQL', 'AWS'],
    color: 'from-cyan-500 to-sky-600',
    link: '#',
    github: '#',
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-violet-600 to-indigo-600 mx-auto rounded-full" />
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            A selection of my recent work. Each project was carefully crafted with attention to detail.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div
                className={`h-48 bg-gradient-to-br ${project.color} flex items-center justify-center`}
              >
                <span className="text-6xl group-hover:scale-110 transition-transform duration-300">
                  {project.image}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2">{project.title}</h3>
                <p className="text-slate-600 text-sm mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-4">
                  <a
                    href={project.link}
                    className="inline-flex items-center gap-1 text-violet-600 font-medium text-sm hover:text-violet-700 transition-colors"
                  >
                    Live Demo
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                  <a
                    href={project.github}
                    className="inline-flex items-center gap-1 text-slate-600 font-medium text-sm hover:text-slate-900 transition-colors"
                  >
                    GitHub
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 text-white font-medium rounded-xl hover:bg-slate-800 transition-colors"
          >
            View All Projects on GitHub
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
