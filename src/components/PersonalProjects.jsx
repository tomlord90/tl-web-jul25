import { Github, ExternalLink, Heart } from 'lucide-react';

export default function PersonalProjects() {
  const projects = [
    {
      name: 'padddel',
      description: 'A padel league manager app for organizing and tracking padel tournaments and leagues.',
      url: 'https://github.com/tomlord90',
      github: 'https://github.com/tomlord90',
      technologies: ['React', 'TypeScript', 'Node.js'],
    },
    {
      name: 'cartographer',
      description: 'A list organiser overlay for Google Maps to help plan and visualize locations.',
      url: 'https://github.com/tomlord90',
      github: 'https://github.com/tomlord90',
      technologies: ['React', 'Google Maps API', 'TypeScript'],
    },
    {
      name: 'Portfolio Website',
      description: 'My personal portfolio website built with React, Vite, and Tailwind CSS.',
      url: 'https://github.com/tomlord90',
      github: 'https://github.com/tomlord90',
      technologies: ['React', 'Vite', 'Tailwind CSS'],
    },
  ];

  const hobbies = [
    'Padel', 'Guitar', 'Photography', 'Chess', 'Football', 'Cooking', 'Reading'
  ];

  return (
    <section id="personal" className="min-h-screen flex flex-col items-center justify-center p-6 overflow-y-auto">
      <h2 className="text-3xl font-bold text-center mb-6 text-zinc-900 dark:text-white">
        Personal Projects & Hobbies
      </h2>

      {/* Personal Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl w-full mb-8">
        {projects.map((project, index) => (
          <a
            key={index}
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
          >
            <div className="flex items-center gap-2 mb-2">
              <h4 className="text-lg font-semibold m-0 text-zinc-900 dark:text-white">
                {project.name}
              </h4>
              <Github className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" />
              <ExternalLink className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" />
            </div>

            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech, techIndex) => (
                <span
                  key={techIndex}
                  className="bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 px-2 py-1 rounded-full text-[10px]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>

      {/* Hobbies Card */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-5 max-w-3xl w-full">
        <div className="flex items-center gap-2 mb-3">
          <Heart className="w-5 h-5 text-zinc-900 dark:text-white" />
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">Hobbies</h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {hobbies.map((hobby, index) => (
            <span
              key={index}
              className="bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 px-3 py-1 rounded-full text-xs"
            >
              {hobby}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
