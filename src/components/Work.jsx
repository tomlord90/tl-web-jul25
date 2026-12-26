import { Heading } from '../art/Lettering';
import { CoinLock, CopperCoil, HouseOnCloud, Microscope, OwnershipNetwork } from '../art/workArt';

const jobs = [
  {
    id: 'aptitude',
    company: 'Aptitude Global',
    url: 'https://www.aptitudeglobal.com',
    role: 'Full-stack developer',
    dates: 'Mar 2026 to now',
    text: 'I build KYC plugins for banks using Linkurious Enterprise. They trace the real owners (UBOs) behind large company structures, to help prevent financial fraud.',
    tech: 'Linkurious Enterprise, Ogma, React, TypeScript, Neo4j, Azure, Claude',
    Art: OwnershipNetwork,
  },
  {
    id: 'erni',
    company: 'ERNI',
    url: 'https://erni.ch',
    role: 'Senior full-stack engineer',
    dates: 'Sep 2025 to Mar 2026',
    text: 'A medical diagnostics platform for healthcare professionals. I led on architecture and mentored junior developers.',
    tech: 'Java, React, InterSystems Caché, Oracle',
    Art: Microscope,
  },
  {
    id: 'azeti',
    company: 'Azeti',
    url: 'https://azeti.net',
    role: 'Full-stack engineer',
    dates: 'Dec 2021 to Jul 2025',
    text: "The production system for the world's largest copper recycler. Event-driven backend, role-based interface, automated bookings.",
    tech: 'Kotlin, TypeScript, Spring, React, Next.js, PostgreSQL, Liquibase, RTK, GitLab CI, Kubernetes, Keycloak, Spring Cloud Gateway',
    Art: CopperCoil,
  },
  {
    id: 'netcetera',
    company: 'Netcetera',
    url: 'https://netcetera.com',
    role: 'Java engineer',
    dates: 'May 2019 to Dec 2021',
    text: 'Payment gateways for banks, built to PCI DSS.',
    tech: 'Java, Spring, AWS, Angular, Rundeck, Lombok, TypeScript',
    Art: CoinLock,
  },
  {
    id: 'propertybase',
    company: 'Propertybase',
    url: 'https://propertybase.com',
    role: 'Salesforce engineer',
    dates: 'Mar 2016 to May 2019',
    text: 'Real estate software on Salesforce. Apex, React components and the build pipeline.',
    tech: 'Salesforce, Apex, Java, React, Heroku, Travis CI',
    Art: HouseOnCloud,
  },
];

export default function Work() {
  return (
    <section className="work" id="work">
      <Heading lines={['WORK']}>Work</Heading>
      <ol className="jobs">
        {jobs.map(({ id, company, url, role, dates, text, tech, Art }) => (
          <li key={id} className={`job ${id}`}>
            <div className="job-text">
              <h3><a href={url}>{company}</a></h3>
              <p className="role">{role}<br />{dates}</p>
              <p>{text}</p>
              <p className="tech">{tech}</p>
            </div>
            <Art />
          </li>
        ))}
      </ol>
    </section>
  );
}
