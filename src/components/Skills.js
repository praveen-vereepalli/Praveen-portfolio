function Skills() {
  return (
    <section className="skills" id="skills">

      <h2>Skills</h2>

      <div className="skills-container">

        {/* HTML */}
        <div className="skill">
          <p>HTML</p>

          <div className="progress-bar">
            <div className="progress html">
              95%
            </div>
          </div>
        </div>

        {/* CSS */}
        <div className="skill">
          <p>CSS</p>

          <div className="progress-bar">
            <div className="progress css">
              90%
            </div>
          </div>
        </div>

        {/* JavaScript */}
        <div className="skill">
          <p>JavaScript</p>

          <div className="progress-bar">
            <div className="progress js">
              85%
            </div>
          </div>
        </div>

        {/* React */}
        <div className="skill">
          <p>React JS</p>

          <div className="progress-bar">
            <div className="progress react">
              80%
            </div>
          </div>
        </div>

        {/* Java */}
        <div className="skill">
          <p>Java</p>

          <div className="progress-bar">
            <div className="progress java">
              75%
            </div>
          </div>
        </div>
          <div className="skill">
          <p>Python</p>

          <div className="progress-bar">
            <div className="progress Python">
              65%
            </div>
          </div>
        </div>

        <div className="skill">
          <p>Sql</p>

          <div className="progress-bar">
            <div className="progress Sql">
              75%
            </div>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Skills;