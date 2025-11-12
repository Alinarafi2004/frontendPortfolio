import { useState } from "react";
import { projectsData, skillsData } from "./data";

export default function App() {
  return (
    <div className="font-sans bg-gray-100 text-gray-900">
      <Header />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="bg-white shadow-md py-4 sticky top-0 z-50 rounded-b-lg">
      <nav className="container mx-auto flex justify-between items-center px-4">
        <a href="#hero" className="text-2xl font-bold hover:text-indigo-600">Alina</a>
        <ul className="flex space-x-6 text-gray-600 font-medium">
          <li><a href="#about" className="hover:text-indigo-600">About</a></li>
          <li><a href="#skills" className="hover:text-indigo-600">Skills</a></li>
          <li><a href="#projects" className="hover:text-indigo-600">Projects</a></li>
          <li><a href="#contact" className="hover:text-indigo-600">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="hero" className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-20 text-center rounded-b-lg shadow-lg">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4">Hi, I'm <span className="text-yellow-300">Alina Rafi</span></h1>
        <p className="text-lg md:text-2xl mb-8 max-w-2xl mx-auto">A passionate MERN Stack Developer dedicated to creating engaging, scalable, and user-friendly web applications.</p>
        <a href="#projects" className="bg-white text-indigo-700 px-8 py-3 rounded-full font-semibold shadow hover:scale-105 transition">View My Work</a>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="container mx-auto px-4 py-16 bg-white rounded-lg shadow-md">
      <h2 className="text-3xl font-bold section-title text-center mb-10">About Me</h2>
      <div className="flex flex-col md:flex-row items-center md:space-x-8">
        <img src="./profile.jpeg" alt="Alina" className="w-full md:w-1/3 rounded-lg shadow-lg mb-6" />
        <div className="md:w-2/3 text-lg text-gray-700">
          <p className="mb-4">Hello! I'm Alina, a passionate full-stack developer with a strong foundation in both front-end and back-end technologies.</p>
          <p className="mb-4">I specialize in intuitive UI design, scalable server-side apps, and database management.</p>
          <p>I love solving real-world problems and always strive to improve through continuous learning.</p>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="container mx-auto px-4 py-16 bg-white rounded-lg shadow-md">
      <h2 className="text-3xl font-bold section-title text-center mb-10">My Skills</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skillsData.map((skill, index) => (
          <div key={index} className="bg-gray-50 p-6 rounded-lg shadow border text-center">
            <h3 className="text-xl font-semibold text-indigo-700 mb-3">{skill.title}</h3>
            <ul className="list-disc list-inside text-gray-600 space-y-1">
              {skill.items.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="container mx-auto px-4 py-16 bg-white rounded-lg shadow-md">
      <h2 className="text-3xl font-bold section-title text-center mb-10">My Projects</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projectsData.map((project, index) => (
          <div key={index} className="project-card bg-gray-50 rounded-lg shadow-md overflow-hidden border">
            <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <a href={project.link} className="inline-block bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 text-sm">View Project</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="container mx-auto px-4 py-16 bg-white rounded-lg shadow-md">
      <h2 className="text-3xl font-bold section-title text-center mb-10">Get In Touch</h2>
      <form className="max-w-xl mx-auto space-y-6">
        <input type="text" placeholder="Your Name" className="form-input" required />
        <input type="email" placeholder="your.email@example.com" className="form-input" required />
        <textarea rows="5" placeholder="Your message..." className="form-input" required></textarea>
        <div className="text-center">
          <button type="submit" className="bg-indigo-600 text-white px-8 py-3 rounded-md font-semibold hover:bg-indigo-700">Send Message</button>
        </div>
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8 text-center rounded-t-lg">
      <p className="mb-4">&copy; 2025 Alina Rafi. All rights reserved.</p>
      <div className="flex justify-center space-x-6">
        <a href="https://www.linkedin.com/in/alina-rafi-21343034a/" className="text-gray-400 hover:text-white">LinkedIn</a>
        <a href="https://github.com/Alinarafi2004?tab=repositories" className="text-gray-400 hover:text-white">GitHub</a>
      </div>
    </footer>
  );
}
