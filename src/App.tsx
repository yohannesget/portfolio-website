import './App.css'

function App() {
  const workExperience = [
    {
      title: 'Verifiable Digital Credential Wallet',
      company: 'INSA',
      description: 'Building secure digital credential systems',
      icon: '🔐'
    },
    {
      title: 'Software Engineering Projects',
      company: 'Haramaya University',
      description: 'Academic projects & system design',
      icon: '💻'
    },
    {
      title: 'Mobile App Development',
      company: 'Personal Projects',
      description: 'React Native & Flutter applications',
      icon: '📱'
    },
    {
      title: 'Creative Media Design',
      company: 'Self-Taught',
      description: 'Graphic design & video editing',
      icon: '🎨'
    }
  ]

  const projects = [
    {
      title: 'Example Project',
      description: 'A real-world project showcasing your development skills and problem-solving abilities.',
      image: 'https://via.placeholder.com/400x300?text=Project+1',
      link: '#',
      github: '#'
    },
    {
      title: 'Example Project',
      description: 'Another impressive project demonstrating your technical expertise and creativity.',
      image: 'https://via.placeholder.com/400x300?text=Project+2',
      link: '#',
      github: '#'
    }
  ]

  const techStack = ['JavaScript', 'React', 'Node.js', 'Python', 'MongoDB', 'Firebase', 'Git', 'Docker']

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    alert('Thank you for reaching out! I will get back to you soon.')
  }

  return (
    <div className="portfolio">
      <header className="header">
        <nav className="nav">
          <div className="logo">Y</div>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#work">Work</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      <section id="home" className="hero">
        <div className="hero-content">
          <div className="avatar-container">
            <img src="/pp.jpg" alt="Yohannes Getaneh" className="avatar" />
            <div className="glow"></div>
          </div>
          
          <div className="hero-text">
            <p className="tagline">Hello I am</p>
            <h1>Yohannes Getaneh</h1>
            <p className="subtitle">Software Engineer | Developer</p>
          </div>

          <p className="hero-description">
            A passionate Software Engineering student from Haramaya University, Ethiopia. 
            I build modern web and mobile applications with clean code and great user experiences. 
            Combining technical expertise with creative skills to solve real-world problems.
          </p>

          <div className="cta-buttons">
            <a href="#contact" className="btn btn-primary">Get In Touch</a>
            <a href="#work" className="btn btn-secondary">View My Work</a>
          </div>
        </div>
      </section>

      <section id="about" className="about">
        <h2>I'm a Software Engineer.</h2>
        <p>Currently looking to join a <span className="highlight">cross-functional team</span> that values improving people's lives through accessible design.</p>
        
        <div className="tech-stack">
          {techStack.map((tech, i) => (
            <span key={i} className="tech-badge">{tech}</span>
          ))}
        </div>
      </section>

      <section id="work" className="work-experience">
        <h2>Work Experience</h2>
        <div className="experience-grid">
          {workExperience.map((exp, index) => (
            <div key={index} className="experience-card">
              <div className="card-icon">{exp.icon}</div>
              <h3>{exp.title}</h3>
              <p className="company">{exp.company}</p>
              <p className="description">{exp.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="projects-section">
        <div className="projects-header">
          <h2>Example Project</h2>
          <p>A real-world project showcasing your development skills and problem-solving abilities.</p>
        </div>
        
        <div className="project-showcase">
          <div className="project-item">
            <div className="project-image">
              <img src="https://via.placeholder.com/500x350?text=Project+Screenshot" alt="Project 1" />
            </div>
            <div className="project-info">
              <h3>Example Project</h3>
              <p>A real-world project showcasing your development skills and problem-solving abilities. Built with modern technologies and best practices.</p>
              <div className="project-links">
                <a href="#" target="_blank" rel="noopener noreferrer">🔗 Live</a>
                <a href="#" target="_blank" rel="noopener noreferrer">⭐ GitHub</a>
              </div>
            </div>
          </div>

          <div className="project-item reverse">
            <div className="project-image">
              <img src="https://via.placeholder.com/500x350?text=Project+Screenshot" alt="Project 2" />
            </div>
            <div className="project-info">
              <h3>Example Project</h3>
              <p>Another impressive project demonstrating your technical expertise and creativity. Showcasing your ability to build scalable solutions.</p>
              <div className="project-links">
                <a href="#" target="_blank" rel="noopener noreferrer">🔗 Live</a>
                <a href="#" target="_blank" rel="noopener noreferrer">⭐ GitHub</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <h2>Contact</h2>
        <p>I'm currently looking to join a cross-functional team that values improving people's lives through accessible design. Feel free to reach out!</p>
        
        <div className="social-links">
          <a href="https://github.com/yohannesget" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://linkedin.com/in/yohannes-getaneh" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="mailto:yohansgetaneh21@gmail.com">Email</a>
        </div>
      </section>

      <footer className="footer">
        <p>&copy; 2026 Yohannes Getaneh. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
