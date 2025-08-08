const About = () => (
  <div className="about-container">
    <div className="about-content">
      <h1>About Me</h1>
      <p className="tagline">Passionate. Curious. Focused.</p>

      <p>
        I'm a frontend developer who loves crafting delightful user experiences.
        I specialize in building responsive web apps using{" "}
        <strong>React</strong>, <strong>TypeScript</strong>, and modern tooling.
        My interest lies in performance, accessibility, and building apps that
        scale.
      </p>

      <p>
        I enjoy solving real-world problems with clean UI and thoughtful UX.
        When I'm not coding, I explore design trends, write technical blogs, or
        dive into open-source.
      </p>

      <h2>Skills</h2>
      <ul className="skills-list">
        <li>React / Next.js</li>
        <li>TypeScript / JavaScript</li>
        <li>Tailwind / CSS Modules</li>
        <li>Git / GitHub / CI</li>
        <li>Figma to Code</li>
      </ul>

      <div className="contact">
        <a href="mailto:riwajprasai03@gmail.com">📧 Email Me</a> |
        <a href="https://github.com/riwajp" target="_blank">
          🐱 GitHub
        </a>
        |
        <a href="https://www.linkedin.com/in/riwaj-prasai/" target="_blank">
          🔗 LinkedIn
        </a>
      </div>
    </div>
  </div>
);

export default About;
