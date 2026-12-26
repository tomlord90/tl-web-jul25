import { Heading } from '../art/Lettering';
import { FingerprintMap, NestedFrames, PadelCourt } from '../art/projectArt';

const projects = [
  {
    id: 'padddel',
    name: 'padddel',
    url: 'https://github.com/tomlord90',
    text: 'Runs padel leagues: tournaments, players, rankings.',
    tech: 'React, TypeScript, Node.js, Zod, Zustand, RTK, Supabase, Vercel',
    Art: PadelCourt,
  },
  {
    id: 'cartographer',
    name: 'cartographer',
    url: 'https://github.com/tomlord90',
    text: 'Filters and tags for your saved places on Google Maps.',
    tech: 'React, TypeScript, Google Maps API, Supabase, Vercel',
    Art: FingerprintMap,
  },
  {
    id: 'tomlord-dev',
    name: 'tomlord.dev',
    url: 'https://github.com/tomlord90',
    text: 'This site.',
    tech: 'React, Vite, Formspree',
    Art: NestedFrames,
  },
];

export default function Projects() {
  return (
    <section className="projects overlap" id="projects">
      <Heading lines={['PROJECTS']}>Projects</Heading>
      <div className="project-columns">
        {projects.map(({ id, name, url, text, tech, Art }) => (
          <div key={id} className={`panel ${id}`}>
            <Art />
            <article>
              <h3 className="project-name"><a href={url}>{name}</a></h3>
              <p>{text}</p>
              <p className="tech">{tech}</p>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
