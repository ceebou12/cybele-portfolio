
import { useState } from 'react';
import './App.css';

const experiences = [
  {
    company: 'Entitled Futures',
    title: 'Web Developer Intern',
    date: 'JUNE 2026 — PRESENT',
    description: [
      'Contribute to the development of an interactive website focused on improving children’s mental health and providing resources for families.',
      'Collaborate with team members to develop website features and improve access to mental health resources.',
      'Assist with community outreach initiatives and public engagement.',
    ],
    tags: ['Web Development', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    company: 'Greek Theatre',
    title: 'Ambassador',
    date: 'AUGUST 2021 — AUGUST 2025',
    description: [
      'Provided front-line customer service by scanning tickets and assisting guests with seating and venue navigation.',
      'Maintained a professional and welcoming environment during high-volume events.',
      'Communicated with guests and staff to resolve issues efficiently.',
    ],
    tags: ['Customer Service', 'Communication', 'Teamwork'],
  },
  {
    company: 'Hunter College',
    title: 'Teaching Assistant',
    date: 'MAY 2025 — JULY 2025',
    description: [
      'Assisted in teaching introductory Python programming concepts to youth students.',
      'Supported lesson activities, answered questions, and helped students debug programs.',
      'Encouraged independent problem-solving and programming skills.',
    ],
    tags: ['Python', 'Teaching', 'Problem Solving'],
  },
  {
    company: 'Lick-Wilmerding',
    title: 'Basketball Camp Instructor',
    date: 'MAY 2019 — AUGUST 2021',
    description: [
      'Led groups of children through basketball drills and skill-building activities.',
      'Managed group dynamics and kept campers engaged and motivated.',
      'Provided instruction to develop teamwork and basketball fundamentals.',
    ],
    tags: ['Leadership', 'Communication', 'Instruction'],
  },
];

const projects = [
  {
    number: '01',
    title: 'Skylrk Product Tracker',
    description:
      'A Python web scraper that collects product information from the Skylrk website using Requests and BeautifulSoup. Uses an SQLite database to store and organize product information.',
    tags: ['Python', 'Requests', 'BeautifulSoup', 'SQLite'],
    type: 'tracker',
  },
  {
    number: '02',
    title: 'Sudoku Generator & Solver',
    description:
      'An interactive Sudoku application built with React and JavaScript. Implements a backtracking algorithm to solve puzzles and provides an interface for user input and puzzle generation.',
    tags: ['JavaScript', 'Node.js', 'React', 'Algorithms'],
    type: 'sudoku',
  },
  {
    number: '03',
    title: 'Twitch Data Dashboard',
    description:
      'A data dashboard that fetches streaming information through the Twitch API using OAuth. Processes data with Pandas, uses Django for the backend, and displays information through a React frontend.',
    tags: ['Python', 'Django', 'SQLite', 'React', 'Pandas'],
    type: 'dashboard',
  },
];

function ProjectPreview({ type }) {
  if (type === 'tracker') {
    return (
      <div className="preview tracker-preview">
        <div className="preview-topbar">
          <span className="preview-dot"></span>
          <span className="preview-dot"></span>
          <span className="preview-dot"></span>
          <span className="preview-title">PRODUCT TRACKER</span>
        </div>
        <div className="tracker-search">Search products...</div>
        {['PRODUCT ONE', 'PRODUCT TWO', 'PRODUCT THREE'].map((name, i) => (
          <div className="tracker-item" key={name}>
            <div className={`product-image product-${i + 1}`}></div>
            <div>
              <div className="preview-line long"></div>
              <div className="preview-line short"></div>
            </div>
            <span className="product-price">${[48, 32, 65][i]}</span>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'sudoku') {
    return (
      <div className="preview sudoku-preview">
        <div className="sudoku-heading">SUDOKU</div>
        <div className="sudoku-board">
          {[
            '5','3','','','7','','','','',
            '6','','','1','9','5','','','',
            '','9','8','','','','','6','',
            '8','','','','6','','','','3',
            '4','','','8','','3','','','1',
            '7','','','','2','','','','6',
            '','6','','','','','2','8','',
            '','','','4','1','9','','','5',
            '','','','','8','','','7','9',
          ].map((cell, index) => (
            <div className="sudoku-cell" key={index}>{cell}</div>
          ))}
        </div>
        <div className="sudoku-controls">
          <span>NEW PUZZLE</span>
          <span>CHECK SOLUTION</span>
        </div>
      </div>
    );
  }

  return (
    <div className="preview dashboard-preview">
      <div className="dashboard-heading">
        <span>STREAM ANALYTICS</span>
        <span className="dashboard-status">● LIVE DATA</span>
      </div>
      <div className="dashboard-stats">
        <div className="stat-card">
          <span>VIEWERS</span>
          <strong>12.8K</strong>
        </div>
        <div className="stat-card">
          <span>CHANNELS</span>
          <strong>248</strong>
        </div>
      </div>
      <div className="chart-title">VIEWER ACTIVITY</div>
      <div className="dashboard-chart">
        {[35, 55, 42, 75, 58, 88, 66, 96, 72, 84, 55, 92].map(
          (height, index) => (
            <div
              className="chart-bar"
              key={index}
              style={{ height: `${height}%` }}
            />
          )
        )}
      </div>
      <div className="chart-labels">
        <span>MON</span><span>TUE</span><span>WED</span>
        <span>THU</span><span>FRI</span>
      </div>
    </div>
  );
}

function App() {
  const [activeJob, setActiveJob] = useState(0);

  return (
    <div className="portfolio">
      <header className="sidebar">
        <div>
          <h1>Cybele Bourelly</h1>
          <h2>Computer Science Student</h2>
          <p className="sidebar-description">
            I build things for the web and enjoy turning
            ideas into useful, thoughtfully designed
            digital experiences.
          </p>

          <nav className="navigation">
            <a href="#about" className="nav-link">
              <span className="nav-line"></span> ABOUT
            </a>
            <a href="#experience" className="nav-link">
              <span className="nav-line"></span> EXPERIENCE
            </a>
            <a href="#projects" className="nav-link">
              <span className="nav-line"></span> PROJECTS
            </a>
          </nav>
        </div>

        <div className="social-links">
          <a href="https://github.com/ceebou12" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/cbourelly/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href="/Cybele%20Resume.pdf" target="_blank" rel="noreferrer">Resume ↗</a>
        </div>
      </header>

      <main className="content">
        
      <section id="about" className="section about-section">
        <div className="about-layout">
          <div className="about-text">
            <p>
              Hi, I'm Cybele! I'm a Computer Science student at
              <a href="https://www.smith.edu/" target="_blank" rel="noreferrer" className="inline-link"> Smith College</a>,
              pursuing a Bachelor of Arts in Computer Science with a
              minor in Economics.
            </p>

            <p>
              My interests include software engineering, web development,
              and building thoughtful digital experiences. I enjoy
              exploring new technologies and creating projects that
              combine problem-solving with creativity.
            </p>

            <p>
              I've worked on web development, programming education,
              and projects involving APIs, databases, and interactive
              applications. I'm always looking for opportunities to
              learn, build, and challenge myself.
            </p>

            <p>Here are a few technologies I've been working with recently:</p>

            <ul className="skills-list">
              <li>Java</li>
              <li>Python</li>
              <li>JavaScript</li>
              <li>React</li>
              <li>SQL</li>
              <li>HTML & CSS</li>
            </ul>
          </div>

          <div className="about-photo">
            <div className="photo-frame">
              <img src="/Cybele Picture.png" alt="Cybele" />
            </div>
          </div>
        </div>
      </section>


        <section id="experience" className="section">
          <h2 className="numbered-heading">Experience</h2>

          <div className="jobs-container">
            <div className="job-tabs" role="tablist" aria-label="Work experience">
              {experiences.map((job, index) => (
                <button
                  key={job.company}
                  className={`job-tab ${activeJob === index ? 'selected' : ''}`}
                  onClick={() => setActiveJob(index)}
                  role="tab"
                  aria-selected={activeJob === index}
                >
                  {job.company}
                </button>
              ))}
            </div>

            <div className="job-panel" role="tabpanel">
              <h3>
                {experiences[activeJob].title}
                <span className="job-company">
                  {' '}@ {experiences[activeJob].company}
                </span>
              </h3>
              <p className="job-date">{experiences[activeJob].date}</p>

              <ul className="experience-details">
                {experiences[activeJob].description.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>

              <div className="tags">
                {experiences[activeJob].tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <h2 className="mobile-heading">PROJECTS</h2>

          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-thumbnail">
                <ProjectPreview type={project.type} />
              </div>
              <div className="card-content">
                <div className="project-number">PROJECT {project.number}</div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </section>

        <footer>
          <p>
            Built with React and CSS.
          </p>
          <p>© 2026 Cybele</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
