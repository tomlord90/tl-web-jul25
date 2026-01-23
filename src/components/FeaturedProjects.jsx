import { ExternalLink } from 'lucide-react';

export default function FeaturedProjects() {
  const projects = [
    {
      company: 'ERNI',
      jobTitle: 'Senior Full-Stack Software Engineer',
      description: 'Medical diagnostics platform enabling healthcare professionals to make faster, more accurate decisions.',
      responsibilities: 'Led full-stack development of critical features, architected microservices infrastructure, mentored junior developers, and collaborated with medical professionals to ensure platform reliability and compliance.',
      image: '/erni.png',
      url: 'https://erni.ch',
      technologies: ['Java', 'React', 'InterSystems Caché', 'Docker', 'Kubernetes'],
      isCurrent: true,
    },
    {
      company: 'Azeti',
      jobTitle: 'Full-Stack MES Engineer',
      description: 'A manufacturing execution system (MES) for the world\'s largest copper recycler.',
      responsibilities: 'Designed and implemented real-time data visualization dashboards, developed REST APIs for industrial IoT devices, optimized database performance, and integrated testing frameworks for quality assurance.',
      image: '/azeti.png',
      url: 'https://azeti.net',
      technologies: ['Kotlin', 'TypeScript', 'Spring', 'React', 'Next.js', 'Spring Boot', 'PostgreSQL', 'Liquibase', 'Gitlab CI', 'Docker', 'Kubernetes', 'Redux Toolkit', 'MUI', 'AG Grid', 'Playwright', 'Jest', 'RTL', 'MSW', 'JUnit', 'Mockito'],
      isCurrent: false,
    },
    {
      company: 'Netcetera',
      jobTitle: 'Java Engineer',
      description: 'Secure payment processing solutions for major financial institutions.',
      responsibilities: 'Built secure payment gateway integrations, implemented authentication and authorization systems, developed automated testing suites, and ensured PCI DSS compliance across all components.',
      image: '/netcetera.jpg',
      url: 'https://netcetera.com',
      technologies: ['Java', 'Spring', 'Spring Boot', 'AWS', 'Kibana', 'Logstash', 'Lombok', 'Angular', 'TypeScript', 'Selenium', 'Jenkins', 'Maven', 'Nexus'],
      isCurrent: false,
    },
    {
      company: 'Propertybase',
      jobTitle: 'Salesforce Engineer',
      description: 'Developing the number one real estate extension for the Salesforce platform.',
      responsibilities: 'Created custom Salesforce components and integrations, developed property management workflows, built responsive user interfaces, and maintained CI/CD pipelines for continuous deployment.',
      image: '/propertybase.png',
      url: 'https://propertybase.com',
      technologies: ['Salesforce', 'Apex', 'Java', 'VisualForce', 'React'],
      isCurrent: false,
    },
  ];

  return (
    <section id="projects" className="min-h-screen flex flex-col items-center justify-center p-6">
      <h2 className="text-3xl font-bold text-center mb-6 text-zinc-900 dark:text-white">
        Projects
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl w-full">
        {projects.map((project, index) => (
          <a
            key={index}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-hidden hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-200 hover:shadow-lg"
          >
            {/* Image Container */}
            <div className="h-[120px] bg-white flex items-center justify-center p-4">
              <img
                src={project.image}
                alt={`${project.company} logo`}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Card Content */}
            <div className="p-5">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-lg font-semibold m-0 text-zinc-900 dark:text-white">
                      {project.company}
                    </h4>
                    <ExternalLink className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" />
                  </div>
                  {project.isCurrent && (
                    <span
                      className="inline-block bg-green-500 text-white px-2 py-1 rounded-full text-[10px] mt-1"
                      style={{ transform: 'scale(0.6)', transformOrigin: 'left' }}
                    >
                      Current
                    </span>
                  )}
                </div>
              </div>

              <p className="text-[15px] text-zinc-500 dark:text-zinc-400 italic mb-3">
                {project.jobTitle}
              </p>

              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-3">
                {project.description}
              </p>

              <p className="text-[13px] text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4 font-roboto font-light">
                {project.responsibilities}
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
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
