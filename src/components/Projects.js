function Projects() {
  return (
    <section className="projects" id="projects">

      <h2>Projects</h2>

      <div className="project-container">

        {/* Weather App */}

        <div className="project-card">

          <h3>Weather App</h3>

          <p>
            Weather checking app using React JS and API.
          </p>

          <a
            href="https://weatherflowing.netlify.app"
            target="_blank"
            rel="noreferrer"
          >
            <button>Open Project</button>
          </a>

        </div>

        {/* Calculator App */}

        <div className="project-card">

          <h3>Calculator App</h3>

          <p>
            Responsive calculator using HTML CSS JavaScript.
          </p>

          <a
            href="https://typecalculate.netlify.app"
            target="_blank"
            rel="noreferrer"
          >
            <button>Open Project</button>
          </a>

        </div>
        {/* New Project */}

      <div className="project-card">

     <h3>Portfolio Website</h3>

    <p>
    Modern responsive portfolio website using Lovable.
    </p>

  <a
    href="https://praveens1.lovable.app"
    target="_blank"
    rel="noreferrer"
  >
    <button>Open Project</button>
  </a>

</div>

      </div>

    </section>
  );
}

export default Projects;