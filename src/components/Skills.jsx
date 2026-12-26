import Ball from '../art/Ball';
import { Heading } from '../art/Lettering';
import { layerStyle } from '../art/waves';

const skills = [
  ['Frontend', 'TypeScript, React, Angular, Ogma, Redux Toolkit, MUI, AG Grid, Tailwind, i18n, OpenAPI Codegen, VisualForce'],
  ['Backend', 'Java, Kotlin, Spring Boot, Neo4j, Liquibase, Keycloak, API Gateway, Salesforce, Apex, Swagger, Lombok, Bugsnag'],
  ['Testing', 'Jest, Playwright, React Testing Library, MSW, Selenium, Jasmine, JUnit, Mockito'],
  // Non-breaking spaces keep names on one line.
  ['DevOps, tools', 'Azure, Docker, Kubernetes, Jenkins, Git, Heroku, Travis\u00a0CI, GitLab\u00a0CI, Logstash, Kibana, Rundeck, Claude'],
  ['Method', <>DDD, TDD, OOP, Agile, <span style={{ whiteSpace: 'nowrap' }}>N-layer</span>, Functional, Hexagonal</>],
];

export default function Skills() {
  return (
    <section className="panel skills overlap" id="skills">
      <Heading lines={['WHAT', 'I USE']}>What I use</Heading>
      <div>
        <ul className="layers">
          {skills.map(([name, list], i) => (
            <li key={name} style={layerStyle(i)}>
              <h3>{name}</h3>
              <p>{list}</p>
            </li>
          ))}
        </ul>
        <div className="languages" style={layerStyle(skills.length)}>
          <Ball />
          <h3>Languages</h3>
          <p>English, native. German, fluent. Spanish and French, professional.</p>
          <h3>Citizenship</h3>
          <p>British and EU</p>
        </div>
      </div>
    </section>
  );
}
