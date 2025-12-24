import { useEffect, useState } from "react";

function App() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  // Booting system simulation
  useEffect(() => {
    let value = 0;

    const interval = setInterval(() => {
      value += Math.floor(Math.random() * 8) + 4;
      if (value >= 100) {
        value = 100;
        clearInterval(interval);
        setTimeout(() => setLoading(false), 500);
      }
      setProgress(value);
    }, 200);

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="loader">
        <h1 className="loader-title">BOOTING SYSTEM</h1>

        <div className="loader-bar">
          <div
            className="loader-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="loader-text">
          Initializing modules... {progress}%
        </p>
      </div>
    );
  }

  return (
    <div className="container">
      {/* Navbar */}
      <nav className="ps-nav">
        <a href="#profile">PROFILE</a>
        <a href="#education">EDUCATION</a>
        <a href="#skills">LOADOUT</a>
        <a href="#projects">MISSIONS</a>
        <a href="#contact">CONTACT</a>
      </nav>

      <header>
        <h1>ISHAN AGRAWAL</h1>
        <p>⚡ MERN Stack Developer • 🧠 Agentic & Generative AI Enthusiast
</p>
      </header>

      {/* PROFILE */}
      <section id="profile">
        <h2 className="section-title">
          <span className="hud-icon"></span>

          Player Profile
        </h2>

          <ul className="profile-list">
    <li>💻 Computer Science undergraduate focused on <strong>MERN stack development</strong></li>
    <li>🤖 Strong interest in <strong>Agentic AI</strong> and <strong>Generative AI systems</strong></li>
    <li>🛠️ Experience building <strong>full-stack web applications</strong> and AI-driven features</li>
    <li>🧠 Solid foundation in <strong>Data Structures & Algorithms</strong></li>
    <li>
      🏆 Active <strong>competitive programmer</strong>
      <ul>
        <li>⭐ CodeChef Rating: 1503</li>
        <li>⭐ Codeforces Rating: 1108</li>
      </ul>
    </li>
    <li>🎮 Interested in <strong>Unity game development</strong> and interactive UI design</li>
    <li>🚀 Currently focused on backend depth, AI integration, and clean code practices</li>
  </ul>
      </section>

      {/* EDUCATION */}
      <section id="education">
        <h2 className="section-title">
          <span className="hud-icon"></span>
          Education
        </h2>

       <div className="edu-block">
    <h3>🎓 Bachelor of Technology — Computer Science Engineering</h3>
    <ul>
      <li>Jaypee Institute of Information Technology, Noida</li>
      <li>Duration: 2024 – 2028</li>
      <li>CGPA: 8.3</li>
    </ul>
  </div>

  <div className="edu-block">
    <h3>🏫 Senior Secondary Schooling (Class XII)</h3>
    <ul>
      <li>Stream: Science (Mathematics + Computer Science)</li>
      <li>Seth Dwarka Prasad Bajaj Education Centre, Mirzapur</li>
      <li>Duration: 2021 – 2023</li>
      <li>Score: 95.33%</li>
    </ul>
  </div>

  <div className="edu-block">
    <h3>🏫 Secondary Schooling (Class X)</h3>
    <ul>
      <li>Stream: Science</li>
      <li>St. Mary’s School, Mirzapur</li>
      <li>Score: 93%</li>
    </ul>
  </div>
      </section>

      {/* SKILLS */}
      <section id="skills">
        <h2 className="section-title">
         <span className="hud-icon"></span>

          Loadout
        </h2>

       
  {/* MERN Stack */}
  <div className="skill">
    <span>MERN Stack (MongoDB, Express, React, Node)</span>
    <div className="bar">
      <div className="fill mern"></div>
    </div>
  </div>

  {/* JavaScript */}
  <div className="skill">
    <span>JavaScript</span>
    <div className="bar">
      <div className="fill js"></div>
    </div>
  </div>

  {/* React */}
  <div className="skill">
    <span>React</span>
    <div className="bar">
      <div className="fill react"></div>
    </div>
  </div>

  {/* Backend & APIs */}
  <div className="skill">
    <span>Backend & REST APIs</span>
    <div className="bar">
      <div className="fill backend"></div>
    </div>
  </div>

  {/* Databases */}
  <div className="skill">
    <span>SQL & DBMS</span>
    <div className="bar">
      <div className="fill sql"></div>
    </div>
  </div>

  {/* AI */}
  <div className="skill">
    <span>Generative & Agentic AI</span>
    <div className="bar">
      <div className="fill ai"></div>
    </div>
  </div>

  {/* Systems */}
  <div className="skill">
    <span>Unix Programming</span>
    <div className="bar">
      <div className="fill unix"></div>
    </div>
  </div>

  {/* Languages */}
  <div className="skill">
    <span>C / C++ / Java</span>
    <div className="bar">
      <div className="fill cpp"></div>
    </div>
  </div>
      </section>

      {/* PROJECTS */}
      <section id="projects">
        <h2 className="section-title">
          <span className="hud-icon"></span>
          Missions
        </h2>

        <div className="projects">

    {/* Mission 1 */}
    <div className="project-card">
      <h3>📁 Scalable File Sharing Platform</h3>
      <p>
        Secure file upload, download & sharing system with
        optimized APIs and cloud storage.
      </p>
      <span className="tech">
        Node.js • Express • MongoDB • AWS S3 • JWT
      </span>
    </div>

    {/* Mission 2 */}
    <div className="project-card">
      <h3>🚗 Ride Matching System</h3>
      <p>
        Optimized ride allocation using graph & heap based
        matching with real-time tracking.
      </p>
      <span className="tech">
        Java • Spring Boot • MySQL • React
      </span>
    </div>

    {/* Mission 3 */}
    <div className="project-card">
      <h3>🏠 Smart Home Control Dashboard</h3>
      <p>
        IoT dashboard with real-time monitoring and
        ML-based energy prediction.
      </p>
      <span className="tech">
        Python • Flask • IoT • Machine Learning
      </span>
    </div>

    {/* Mission 4 */}
    <div className="project-card">
      <h3>⚙️ Multithreaded Log Analyzer</h3>
      <p>
        High-performance log processing system achieving
        3× speedup using multithreading.
      </p>
      <span className="tech">
        C++ • STL • Multithreading • File I/O
      </span>
    </div>

    {/* Mission 5 */}
    <div className="project-card">
      <h3>🤖 AI Resume Analyzer</h3>
      <p>
        AI-powered resume analysis tool with ATS insights
        and skill extraction.
      </p>
      <span className="tech">
        MERN Stack • Generative AI • NLP
      </span>
    </div>

    {/* Mission 6 */}
    <div className="project-card">
      <h3>🧠 Agentic AI Task Orchestrator</h3>
      <p>
        Autonomous AI system capable of planning and
        executing multi-step workflows.
      </p>
      <span className="tech">
        Python • Agentic AI • LangChain
      </span>
    </div>

  </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section id="achievements">
        <h2 className="section-title">
          <span className="hud-icon"></span>
          Achievements
        </h2>

        <div className="achievements">
    <div className="trophy">
      🏅 Active Hackathon Participant  
      <br />
      <span>
        Regularly participating in national & inter-college hackathons,
        focusing on MERN stack and AI-driven solutions.
      </span>
    </div>

    <div className="trophy">
      ☁️ Google Cloud Arcade & GCS  
      <br />
      <span>
        Completed multiple hands-on labs and challenges under Google Cloud
        Arcade & Google Cloud Skill Boost programs.
      </span>
    </div>

    <div className="trophy">
      🥈 International Taekwondo Silver Medalist  
      <br />
      <span>
        Won Silver Medal at an International-level Taekwondo Championship,
        demonstrating discipline, consistency, and competitive mindset.
      </span>
    </div>

    <div className="trophy">
      💡 Competitive Programming  
      <br />
      <span>
        CodeChef Rating: <strong>1503</strong> • Codeforces Rating:
        <strong>1108</strong>
      </span>
    </div>
  </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
  <h2 className="section-title">
    <span className="hud-icon"></span>
    Contact
  </h2>

  <ul className="contact-list">
    <li>
      📞 <strong>Phone:</strong> +91 9555109512
    </li>

    <li>
      📧 <strong>Email:</strong>
      <ul>
        <li>ishanagrawal.mzp12@gmail.com</li>
        <li>agrawalishan2005@gmail.com</li>
      </ul>
    </li>

    <li>
      💻 <strong>GitHub:</strong>{" "}
      <a
        href="https://github.com/ishan2005"
        target="_blank"
        rel="noopener noreferrer"
      >
        github.com/ishan2005
      </a>
    </li>

    <li>
      🔗 <strong>LinkedIn:</strong>{" "}
      <a
        href="https://www.linkedin.com/in/ishan-agrawal-539138321"
        target="_blank"
        rel="noopener noreferrer"
      >
        linkedin.com/in/ishan-agrawal
      </a>
    </li>
  </ul>

  {/* Resume Button */}
  <a
    href="/Ishan_Agrawal_Resume.pdf"
    download
    className="resume-btn"
  >
    Download Resume
  </a>
</section>

    </div>
  );
}

export default App;
