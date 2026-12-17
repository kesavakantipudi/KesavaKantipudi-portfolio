import { projects, skillGroups } from '../portfolio';
import Icon from './Icon';
import ProjectArt from './ProjectArt';
import { SectionHeading, SocialLinks } from './Section';

export function About() {
  return (
    <section id="about" aria-label="About me" className="page-width chapter bio">
      <div className="bio-copy">
        <SectionHeading number="02" label="About Me">
          I build AI-driven applications that turn data and ideas into <em>practical solutions.</em>
        </SectionHeading>
        <p>
          I'm <strong>Kesava Sai Veerendra Kantipudi</strong>, an AI/ML engineering student currently pursuing B.Tech in Artificial Intelligence and Machine Learning at Aditya College of Engineering. I focus on building intelligent systems, machine learning models, and AI-powered web experiences that solve real-world challenges.
        </p>
        <p>
          My experience spans Python, Java, SQL, NLP, RAG, web development, Power BI, and AWS deployment. I enjoy learning new AI tools, solving problems creatively, and delivering projects that make data and automation more useful.
        </p>
        <SocialLinks />
      </div>
      <figure className="bio-photo">
        <img className="bio-scene" src="/portraits/laptop-640.webp"
          srcSet="/portraits/laptop-640.webp 640w, /portraits/laptop-1200.webp 1200w"
          sizes="(max-width: 800px) 90vw, (max-width: 1440px) 42vw, 560px"
          loading="lazy" alt="Kesava working at his laptop" />
        <figcaption>
          <img src="/portraits/technical-hub-224.webp" width="56" height="56"
            loading="lazy" alt="Kesava in a Technical Hub polo" />
          <div>Kesava Kantipudi<span>Rajahmundry, India</span></div>
        </figcaption>
      </figure>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" aria-label="Skills" className="page-width chapter skills-layout">
      <div className="skills-intro">
        <SectionHeading number="03" label="Skills">
          Technologies I work with <em>daily.</em>
        </SectionHeading>
        <p>I combine software engineering, AI modeling, and dashboard design to build reliable products with polished interfaces.</p>
      </div>
      <div className="skill-list">
        {skillGroups.map(({ title, icon, items }) => (
          <div key={title} className="skill-group">
            <Icon name={icon} size={26} />
            <div>
              <h3>{title}</h3>
              <ul>
                {items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" aria-label="Projects" className="page-width chapter">
      <div className="work-intro">
        <SectionHeading number="04" label="Projects">
          Featured Projects <em>&amp; Research</em>
        </SectionHeading>
        <p>A collection of my recent work spanning machine learning, NLP, data analysis, and web development. All projects are available on GitHub.</p>
      </div>
      <div className="project-grid">
        {projects.map(({ title, description, repo, tech, art, status }, index) => (
          <article className="project" key={repo}>
            <ProjectArt type={art} number={index + 1} />
            <div className="project-copy">
              {status && <span className="project-status">{status}</span>}
              <h3>{title}</h3>
              <p>{description}</p>
              <ul aria-label="Technologies">
                {tech.map(item => <li key={item}>{item}</li>)}
              </ul>
              <a href={repo} target="_blank" rel="noreferrer" aria-label={`View Repository for ${title}`}>
                <Icon name="github" size={19} /> View Repository <Icon name="external" size={16} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
