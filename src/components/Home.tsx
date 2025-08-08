const Home = () => {
  return (
    <div className="home-container">
      <div className="home-content">
        <img
          src="./profile.png"
          alt="Profile"
          loading="lazy"
          className="profile-image"
        />
        <h1>
          <span className="highlight"> Hello, I'm Riwaj</span>
        </h1>
        <p className="description">
          I'm a passionate developer focused on building fast, accessible, and
          beautiful web apps.
        </p>
        <div className="button-group">
          <a href="/projects" className="btn">
            View Projects
          </a>
          <a href="/about" className="btn secondary">
            About Me
          </a>
        </div>
      </div>
    </div>
  );
};

export default Home;
