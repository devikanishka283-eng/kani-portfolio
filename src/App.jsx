import React from 'react'

export default function App() {
  const skills = [
    'Python', 'C++', 'Data Structures', 'React.js', 'Node.js',
    'HTML5', 'CSS3', 'JavaScript (ES6+)', 'Git & GitHub', 'MS Office'
  ]

  const projects = [
    {
      title: 'Personal Developer Portfolio',
      desc: 'A responsive personal portfolio built with React.js and Vite to showcase my skills, education, and projects.',
      tech: 'React.js • Vite • CSS3 • Vercel'
    },
    {
      title: 'Singly Linked List Operations',
      desc: 'Implementation of core Data Structures operations including insertion, deletion, and traversal.',
      tech: 'C++ • Data Structures'
    },
    {
      title: 'Python Practice Scripts',
      desc: 'Collection of beginner-friendly Python programs covering loops, functions, and basic problem solving.',
      tech: 'Python'
    }
  ]

  return (
    <>
      <nav className="nav">
        <div className="logo">Kanishka R</div>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <main className="container">
        <header className="hero">
          <h1>Hi, I'm <span>Kanishka R</span></h1>
          <p>
            BCA Student at University of Madras & Aspiring Software Developer.
            Building clean, responsive web experiences with React.js and core programming skills.
          </p>
          <a href="#contact" className="btn">Contact Me</a>
        </header>

        <section id="about">
          <h2>About Me</h2>
          <div className="card">
            <p>
              I am a Bachelor of Computer Applications (BCA) student at Patrician College of Arts and Science
              (University of Madras). I have a strong interest in programming, Data Structures, and web development,
              and I am currently learning full-stack fundamentals with React.js and Node.js.
            </p>
          </div>
        </section>

        <section id="skills">
          <h2>Skills</h2>
          <div className="skills-grid">
            {skills.map((skill) => (
              <span key={skill} className="skill-tag">{skill}</span>
            ))}
          </div>
        </section>

        <section id="education">
          <h2>Education</h2>
          <div className="card">
            <h3>Bachelor of Computer Applications (BCA)</h3>
            <p>Patrician College of Arts and Science, University of Madras</p>
            <p className="tech">2025 – 2028 • Relevant Coursework: Python, C++, Data Structures, Accounting</p>
          </div>
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <div className="projects-grid">
            {projects.map((p) => (
              <div key={p.title} className="card">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <p className="tech">{p.tech}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <div className="card contact-links">
            <p>Email: <a href="mailto:devikanishka283@gmail.com">devikanishka283@gmail.com</a></p>
            <p>Phone: <a href="tel:8124778957">8124778957</a></p>
          </div>
        </section>
      </main>

      <footer>
        © 2026 Kanishka R. Built with React.js & Vite.
      </footer>
    </>
  )
}
