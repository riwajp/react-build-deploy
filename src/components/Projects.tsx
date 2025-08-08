const projects = [
  {
    title: "Portfolio Website",
    description:
      "A personal website built with React and TypeScript to showcase my work and resume.",
    tech: ["React", "TypeScript", "CSS"],
    link: "https://project-1.com",
  },
  {
    title: "Task Manager App",
    description:
      "A full-stack task manager with user auth, task tracking, and reminders.",
    tech: ["React", "Node.js", "MongoDB"],
    link: "https://github.com/riwajp/task-manager",
  },
  {
    title: "News Dashboard",
    description:
      "A real-time media monitoring dashboard that clusters and visualizes Nepali news.",
    tech: ["Next.js", "Tailwind", "Python"],
    link: "https://github.com/riwajp/news-dashboard",
  },
];

const Projects = () => (
  <div className="projects-container">
    <h1>My Projects</h1>
    <div className="projects-grid">
      {projects.map((project, index) => (
        <div className="project-card" key={index}>
          <h2>{project.title}</h2>
          <p>{project.description}</p>
          <div className="tech-stack">
            {project.tech.map((techItem) => (
              <span key={techItem} className="tech-pill">
                {techItem}
              </span>
            ))}
          </div>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link"
          >
            View Project →
          </a>
        </div>
      ))}
    </div>
  </div>
);

export default Projects;
