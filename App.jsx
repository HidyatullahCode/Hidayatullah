
import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Link
} from "react-router-dom";

import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  Code2,
  Database,
  Server,
  Globe,
  Github,
  Mail,
  MapPin,
  ExternalLink,
  Layers,
  Monitor,
  Smartphone,
  Terminal,
  Send,
  CheckCircle2
} from "lucide-react";

import "./style.css";

const personal = {
  name: "Hidayatullah Afghan",
  title: "Full-Stack Web Developer",
  email: "hidyatullah602@gmail.com",
  github: "https://github.com/HidyatullahCode",
  location: "Kabul, Afghanistan"
};

const skills = [
  { name: "HTML5", category: "Frontend", level: "Advanced", icon: Globe },
  { name: "CSS3", category: "Frontend", level: "Advanced", icon: Layers },
  { name: "JavaScript", category: "Frontend", level: "Learning", icon: Code2 },
  { name: "React.js", category: "Frontend", level: "Learning", icon: Monitor },
  { name: "Node.js", category: "Backend", level: "Learning", icon: Terminal },
  { name: "Express.js", category: "Backend", level: "Learning", icon: Server },
  { name: "Python", category: "Programming", level: "Intermediate", icon: Code2 },
  { name: "MySQL", category: "Database", level: "Learning", icon: Database },
  { name: "Git & GitHub", category: "Tools", level: "Learning", icon: Github }
];

function Logo() {
  return (
    <Link to="/" className="logo">
      <span className="logo-symbol">
        <span>H</span>
        <span>A</span>
      </span>
      <span className="logo-name">
        Hidayatullah
        <small>FULL-STACK DEVELOPER</small>
      </span>
    </Link>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" 
    { name: "About", path: "/about" },
    { name: "Skills", path: "/skills" },
    { name: "Projects", path: "/projects" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" }
  ];

  return (
    <header className="navbar">
      <div className="nav-container">
        <Logo />

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {link.name}
            </NavLink>
          ))}

          <a
            href={personal.github}
            target="_blank"
            rel="noreferrer"
            className="nav-github"
          >
            GitHub <ArrowUpRight size={15} />
          </a>
        </nav>
      </div>
    </header>
  );
}

function PageHeading({ label, title, description }) {
  return (
    <div className="page-heading">
      <span className="eyebrow">{label}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}

function Home() {
  return (
    <main className="home-page">
      <section className="hero container">
        <div className="hero-content">
          <div className="status">
            <span className="status-dot"></span>
            OPEN TO LEARNING & OPPORTUNITIES
          </div>

          <span className="hero-small">HELLO, I'M</span>

          <h1>
            Hidayatullah
            <span>Afghan.</span>
          </h1>

          <h2>
            Full-Stack Web Developer
          </h2>

          <p className="hero-description">
            I build modern, responsive and user-friendly websites.
            I enjoy working with frontend and backend technologies
            to create useful digital experiences.
          </p>

          <div className="hero-buttons">
            <Link to="/projects" className="btn-primary">
              Explore My Work <ArrowUpRight size={18} />
            </Link>

            <Link to="/contact" className="btn-outline">
              Contact Me <ArrowRight size={18} />
            </Link>
          </div>

          <div className="hero-location">
            <MapPin size={16} />
            {personal.location}
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-top">
            <span>DEVELOPER PROFILE</span>
            <span className="green-circle"></span>
          </div>

          <div className="big-ha">
            <span>H</span>
            <span>A</span>
          </div>

          <div className="visual-name">
            <h3>Hidayatullah Afghan</h3>
            <p>Creating ideas into digital reality.</p>
          </div>

          <div className="visual-footer">
            <span>REACT.JS</span>
            <span>NODE.JS</span>
            <span>EXPRESS.JS</span>
          </div>
        </div>
      </section>

      <section className="quick-info container">
        <div>
          <span className="info-number">01</span>
          <h3>Frontend</h3>
          <p>Modern and responsive interfaces.</p>
        </div>
        <div>
          <span className="info-number">02</span>
          <h3>Backend</h3>
          <p>Server-side development with Node.js.</p>
        </div>
        <div>
          <span className="info-number">03</span>
          <h3>Database</h3>
          <p>Learning database design and management.</p>
        </div>
      </section>
    </main>
  );
}

function About() {
  return (
    <main className="page container">
      <PageHeading
        label="ABOUT ME"
        title="A little about myself."
        description="Get to know my background, interests and journey in web development."
      />

      <div className="about-grid">
        <div className="about-card">
          <span className="about-icon"><Code2 /></span>
          <h2>Who Am I?</h2>
          <p>
            My name is Hidayatullah Afghan. I am a Computer Science
            student and an aspiring Full-Stack Web Developer from
            Kabul, Afghanistan.
          </p>
          <p>
            I enjoy learning programming, building websites and
            improving my development skills through practical projects.
          </p>
        </div>

        <div className="about-details">
          <div className="detail-item">
            <span>FULL NAME</span>
            <strong>{personal.name}</strong>
          </div>
          <div className="detail-item">
            <span>PROFESSION</span>
            <strong>{personal.title}</strong>
          </div>
          <div className="detail-item">
            <span>EDUCATION</span>
            <strong>Computer Science Student</strong>
          </div>
          <div className="detail-item">
            <span>LOCATION</span>
            <strong>{personal.location}</strong>
          </div>
          <div className="detail-item">
            <span>EMAIL</span>
            <strong>{personal.email}</strong>
          </div>
        </div>
      </div>
    </main>
  );
}

function Skills() {
  return (
    <main className="page container">
      <PageHeading
        label="MY EXPERTISE"
        title="Technologies I work with."
        description="My current technical skills and technologies I am learning."
      />

      <div className="skills-grid">
        {skills.map((skill) => {
          const Icon = skill.icon;
          return (
            <div className="skill-card" key={skill.name}>
              <div className="skill-icon"><Icon /></div>
              <div>
                <h3>{skill.name}</h3>
                <p>{skill.category}</p>
              </div>
              <span className="skill-level">{skill.level}</span>
            </div>
          );
        })}
      </div>

      <div className="learning-box">
        <Terminal size={27} />
        <div>
          <h3>Always learning, always improving.</h3>
          <p>
            I am currently improving my backend development skills
            with Node.js, Express.js and MySQL.
          </p>
        </div>
      </div>
    </main>
  );
}

const projects = [
  {
    number: "01",
    name: "VisitAfghan",
    type: "Tourism Website",
    description:
      "A website that introduces the beautiful destinations, culture and tourism of Afghanistan.",
    tech: ["React", "JavaScript", "CSS"],
    link: "https://visit-afghan.vercel.app/"
  },
  {
    number: "02",
    name: "Personal Portfolio",
    type: "Portfolio Website",
    description:
      "A personal website presenting my developer profile, skills and projects.",
    tech: ["React", "CSS", "JavaScript"],
    link: "https://hidayatullah-portfolio-blush.vercel.app/"
  }
];

function Projects() {
  return (
    <main className="page container">
      <PageHeading
        label="MY WORK"
        title="Projects I've created."
        description="A selection of my web development projects and practical work."
      />

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-top">
              <span>{project.number} / PROJECT</span>
              <ExternalLink size={19} />
            </div>

            <div className="project-art">
              <Code2 size={56} />
              <span>{project.name}</span>
            </div>

            <span className="project-type">{project.type}</span>
            <h2>{project.name}</h2>
            <p>{project.description}</p>

            <div className="tech-list">
              {project.tech.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <a
              className="project-link"
              href={project.link}
              target="_blank"
              rel="noreferrer"
            >
              Visit Project <ArrowUpRight size={18} />
            </a>
          </article>
        ))}
      </div>
    </main>
  );
}

const services = [
  {
    icon: Monitor,
    title: "Website Development",
    text: "Building modern and responsive websites for different needs."
  },
  {
    icon: Smartphone,
    title: "Responsive Design",
    text: "Creating layouts that work across desktop, tablet and mobile."
  },
  {
    icon: Server,
    title: "Backend Development",
    text: "Building server-side applications and APIs with Node.js and Express.js."
  },
  {
    icon: Database,
    title: "Database Solutions",
    text: "Working with SQL and MySQL to organize application data."
  }
];

function Services() {
  return (
    <main className="page container">
      <PageHeading
        label="WHAT I DO"
        title="Services & capabilities."
        description="The types of web development work I am learning and building."
      />

      <div className="services-grid">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <div className="service-card" key={service.title}>
              <div className="service-icon"><Icon /></div>
              <h2>{service.title}</h2>
              <p>{service.text}</p>
              <ArrowUpRight className="service-arrow" />
            </div>
          );
        })}
      </div>
    </main>
  );
}



function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (sending) return;

    setSending(true);
    setStatus("Sending your message...");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to send your message."
        );
      }

      setStatus("Your message was sent successfully!");

      setForm({
        name: "",
        email: "",
        message: ""
      });

    } catch (error) {
      setStatus(
        error.message || "Something went wrong. Please try again."
      );

    } finally {
      setSending(false);
    }
  }

  return (
    <main className="page container">
      <PageHeading
        label="GET IN TOUCH"
        title="Let's talk about your idea."
        description="Have a question or project idea? Send me a message."
      />

      <div className="contact-grid">
        <div className="contact-info">
          <h2>Let's connect.</h2>
          <p>
            I am open to learning, collaboration and new opportunities.
          </p>

          <a href={`mailto:${personal.email}`} className="contact-detail">
            <Mail />
            <span>
              <small>EMAIL</small>
              {personal.email}
            </span>
          </a>

          <a
            href={personal.github}
            target="_blank"
            rel="noreferrer"
            className="contact-detail"
          >
            <Github />
            <span>
              <small>GITHUB</small>
              HidyatullahCode
            </span>
          </a>

          <div className="contact-detail">
            <MapPin />
            <span>
              <small>LOCATION</small>
              {personal.location}
            </span>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>Your Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />

          <label>Your Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />

          <label>Your Message</label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Write your message..."
            rows="5"
            required
          />

          <button
            type="submit"
            className="btn-primary"
            disabled={sending}
          >
            {sending ? "Sending..." : "Send Message"}
            <Send size={17} />
          </button>

          {status && <p className="form-status">{status}</p>}
        </form>
      </div>
    </main>
  );
}






// function Contact() {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     message: ""
//   });

//   const [status, setStatus] = useState("");

//   function handleChange(e) {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value
//     });
//   }

//   async function handleSubmit(e) {
//     e.preventDefault();
//     setStatus("Sending...");

//     try {
//       const response = await fetch("http://localhost:5000/api/contact", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify(form)
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || "Could not send message.");
//       }

//       setStatus("Message received successfully!");
//       setForm({ name: "", email: "", message: "" });
//     } catch (error) {
//       setStatus(
//         "Could not connect to the server. Please start the backend."
//       );
//     }
//   }

//   return (
//     <main className="page container">
//       <PageHeading
//         label="GET IN TOUCH"
//         title="Let's talk about your idea."
//         description="Have a question or project idea? Send me a message."
//       />

//       <div className="contact-grid">
//         <div className="contact-info">
//           <h2>Let's connect.</h2>
//           <p>
//             I am open to learning, collaboration and new opportunities.
//           </p>

//           <a href={`mailto:${personal.email}`} className="contact-detail">
//             <Mail />
//             <span>
//               <small>EMAIL</small>
//               {personal.email}
//             </span>
//           </a>

//           <a
//             href={personal.github}
//             target="_blank"
//             rel="noreferrer"
//             className="contact-detail"
//           >
//             <Github />
//             <span>
//               <small>GITHUB</small>
//               HidyatullahCode
//             </span>
//           </a>

//           <div className="contact-detail">
//             <MapPin />
//             <span>
//               <small>LOCATION</small>
//               {personal.location}
//             </span>
//           </div>
//         </div>

//         <form className="contact-form" onSubmit={handleSubmit}>
//           <label>Your Name</label>
//           <input
//             name="name"
//             value={form.name}
//             onChange={handleChange}
//             placeholder="Enter your name"
//             required
//           />

//           <label>Your Email</label>
//           <input
//             type="email"
//             name="email"
//             value={form.email}
//             onChange={handleChange}
//             placeholder="Enter your email"
//             required
//           />

//           <label>Your Message</label>
//           <textarea
//             name="message"
//             value={form.message}
//             onChange={handleChange}
//             placeholder="Write your message..."
//             rows="5"
//             required
//           />

//           <button type="submit" className="btn-primary">
//             Send Message <Send size={17} />
//           </button>

//           {status && <p className="form-status">{status}</p>}
//         </form>
//       </div>
//     </main>
//   );
// }

function NotFound() {
  return (
    <main className="page container not-found">
      <h1>404</h1>
      <p>Sorry, this page could not be found.</p>
      <Link to="/" className="btn-primary">Back Home</Link>
    </main>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <Logo />
        <p>© {new Date().getFullYear()} Hidayatullah Afhan. All rights reserved.</p>
        <a href={personal.github} target="_blank" rel="noreferrer">
          <Github size={20} />
        </a>
      </div>
    </footer>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
