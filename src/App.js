import React from "react";

function App() {
  return (
    <div style={styles.app}>
      {/* Navbar */}
      <nav style={styles.nav}>
        { <h2 style={styles.logo}>Ganesh Karri</h2> }
        <div style={styles.navLinks}>
          <a href="#home" style={styles.link}>Home</a>
          <a href="#about" style={styles.link}>About</a>
          <a href="#skills" style={styles.link}>Skills</a>
          <a href="#projects" style={styles.link}>Projects</a>
          <a href="#contact" style={styles.link}>Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" style={styles.hero}>
        <h1 style={styles.title}>Hi, I'm Ganesh Karri 👋</h1>
        <p style={styles.subtitle}>
          Frontend Developer | React | JavaScript
        </p>
        <button style={styles.button}>Download Resume</button>
      </section>

      {/* About */}
      <section id="about" style={styles.section}>
        <h2 style={styles.heading}>About Me</h2>
        <p style={styles.text}>
          I am a passionate frontend developer focused on building responsive
          and user-friendly web applications using React, HTML, CSS, and
          JavaScript. My goal is to become a professional software developer.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" style={styles.sectionAlt}>
        <h2 style={styles.heading}>Skills</h2>
        <div style={styles.skills}>
          {["HTML", "CSS", "JavaScript", "React", "Bootstrap", "Git"].map(
            (skill) => (
              <span key={skill} style={styles.skill}>
                {skill}
              </span>
            )
          )}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" style={styles.section}>
        <h2 style={styles.heading}>Projects</h2>
        <div style={styles.projects}>
          <div style={styles.card}>
            <h3>Portfolio Website</h3>
            <p>Responsive portfolio built using React.</p>
          </div>
          <div style={styles.card}>
            <h3>School App</h3>
            <p>Login, timetable, homework features.</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" style={styles.sectionAlt}>
        <h2 style={styles.heading}>Contact Me</h2>
        <p>Email: ganeshkarri4168@gmail.com</p>
        <p>Phone: +91 9346671055</p>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        © 2025 Ganesh Karri | All Rights Reserved
      </footer>
    </div>
  );
}

const styles = {
  app: {
    fontFamily: "Arial, sans-serif",
    lineHeight: 1.6,
  },
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 30px",
    background: "#0f172a",
    color: "#fff",
    flexWrap: "wrap",
  },
  logo: { margin: 0,
    fontSize: "24px",
    color: "#358035ff"
  },
  navLinks: {
    display: "flex",
    gap: "105px",
    flexWrap: "wrap",
  },
  link: {
    color: "#f48b8bff",
    textDecoration: "none",
    fontSize: "16px",
  },
  hero: {
    padding: "100px 20px",
    textAlign: "center",
    background: "linear-gradient(135deg,#38bdf8,#6366f1)",
    color: "#100f10ff",
  },
  title: {
    fontSize: "40px",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "18px",
    marginBottom: "20px",
  },
  button: {
    padding: "10px 20px",
    fontSize: "16px",
    border: "none",
    borderRadius: "30px",
    cursor: "pointer",
  },
  section: {
    padding: "60px 20px",
    textAlign: "center",
    background: "#68b7d7ff",
  },
  sectionAlt: {
    padding: "60px 20px",
    textAlign: "center",
    background: "#73a2d1ff",
  },
  heading: {
    fontSize: "28px",
    marginBottom: "20px",
  },
  text: {
    maxWidth: "700px",
    margin: "auto",
  },
  skills: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "10px",
  },
  skill: {
    padding: "10px 15px",
    background: "#a7cd60ff",
    borderRadius: "20px",
  },
  projects: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
    background: "#e4bf68ff",
  },
  card: {
    width: "250px",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(168, 93, 93, 0.1)",
  },
  footer: {
    padding: "15px",
    textAlign: "center",
    background: "#0f172a",
    color: "#fff",
  },
};

export default App;
