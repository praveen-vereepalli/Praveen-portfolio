import profile from "../assets/profile.jpeg";

function Home() {
  return (
    <section className="hero" id="home">

      <div className="hero-text">
        <h1>
  <span className="hello">Hello, I'm</span>
  <br />

  <span className="name">
    <span className="p">P</span>
    <span className="r">r</span>
    <span className="a">a</span>
    <span className="v">v</span>
    <span className="e">e</span>
    <span className="e2">e</span>
    <span className="n">n</span>
  </span>
        </h1>

      <div className="moving-text">
        <h1>
        Frontend Developer | React Developer
        </h1>
        </div>

        <p>
          An aspiring [Frontend Developer / Software Engineer and Data Analyst] pursuing
          my B.Tech [Computer Science Engineering and Artificial intelligence]
          (Graduating 2027).I love building things with code and solving complex problems.
        </p>

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
        >
  <button>View Resume</button>
</a>
        
      </div>

      <div className="hero-image">
        <img src={profile} alt="profile" />
      </div>

    </section>
  );
}

export default Home;