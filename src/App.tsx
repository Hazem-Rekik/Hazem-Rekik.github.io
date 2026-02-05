import  { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, Phone, MapPin, ChevronDown, Award, Briefcase, GraduationCap, Code, Rocket, Zap, Brain, Eye, ShoppingCart, BarChart3 } from 'lucide-react';

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'experience', 'projects', 'skills', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const experiences = [
    {
      title: "Data Science Intern",
      company: "Vision Age VFX",
      location: "Remote - Sousse, Tunisia",
      period: "Feb 2025 - Jul 2025",
      icon: <Eye className="w-5 h-5" />,
      description: "Working on innovative Computer Vision and AI projects including screen detection, object tracking, and video content replacement.",
      technologies: ["Python", "Deep Learning", "Computer Vision", "PyTorch"],
      achievements: [
        "Applied state-of-the-art deep learning models in real VFX workflows",
        "Enhanced automation, tracking, and content generation capabilities"
      ]
    },
    {
      title: "Business Intelligence Intern",
      company: "Tradrly",
      location: "Mahdia, Tunisia",
      period: "Aug 2024 - Sep 2024",
      icon: <BarChart3 className="w-5 h-5" />,
      description: "Developed Python scripts for data analysis and created interactive dashboards.",
      technologies: ["Power BI", "Excel", "SQL"],
      achievements: [
        "Built interactive dashboards with Power BI",
        "Performed data analysis and visualization"
      ]
    },
    {
      title: "Software Development Intern",
      company: "As You Serve",
      location: "Sousse, Tunisia",
      period: "Mar 2022 - Jun 2022",
      icon: <ShoppingCart className="w-5 h-5" />,
      description: "Contributed to e-commerce platform development with user authentication and analytics features.",
      technologies: ["CodeIgniter", "HTML", "CSS", "MySQL"],
      achievements: [
        "Contributed to e-commerce platform development",
        "Implemented user authentication and database features"
      ]
    }
  ];

  const projects = [
    {
      title: "Computer Vision for VFX",
      description: "Working on confidential VFX projects involving screen detection, object tracking, and content replacement using state-of-the-art deep learning models. (Under NDA)",
      technologies: ["Python", "Deep Learning", "Computer Vision", "PyTorch"],
      icon: <Brain className="w-6 h-6" />,
      link: null,
      github: null
    },
    {
      title: "Business Intelligence Analytics",
      description: "Comprehensive BI project with interactive dashboards, data visualization, and automated reporting for business metrics tracking.",
      technologies: ["Power BI", "R", "SQL", "Excel"],
      icon: <BarChart3 className="w-6 h-6" />,
      link: null,
      github: "https://github.com/Hazem-Rekik"
    },
    {
      title: "E-Commerce Platform",
      description: "Dynamic online marketplace with real-time analytics, user authentication, and recommendation systems built during internship.",
      technologies: ["CodeIgniter", "MySQL", "HTML", "CSS", "JavaScript"],
      icon: <ShoppingCart className="w-6 h-6" />,
      link: null,
      github: null
    }
  ];

  const skills = {
    "Industry Knowledge": [
      "Software Engineering",
      "Business Intelligence",
      "Data Science",
      "Computer Vision",
      "Artificial Intelligence",
      "Web Development",
      "E-commerce Development"
    ],
    "Tools & Technologies": [
      "Python",
      "Power BI",
      "AWS",
      "MySQL",
      "HTML/CSS",
      "Deep Learning",
      "Git",
      "Microsoft Teams",
      "CodeIgniter"
    ],
    "Interpersonal Skills": [
      "Project Management",
      "Problem Solving",
      "Team Collaboration",
      "Analytical Thinking",
      "Communication",
      "Adaptability"
    ]
  };

  const certifications = [
    "CCNA 1: Introduction to Networks",
    "CCNA 2: Switching, Routing, Wireless",
    "AWS Academy: Microservices & CI/CD",
    "TOEIC B1 (English)",
    "DELF B2 (French)"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-950/95 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex-shrink-0">
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                HR
              </span>
            </div>
            
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                {['Home', 'About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-all ${
                      activeSection === item.toLowerCase()
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-slate-800"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-slate-950/95 backdrop-blur-lg">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {['Home', 'About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-slate-800 hover:text-white"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8 animate-fade-in">
            <div className="inline-block p-1 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 mb-8">
              <div className="w-32 h-32 rounded-full bg-slate-900 flex items-center justify-center text-6xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                HR
              </div>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Hazem Rekik
          </h1>
          
          <p className="text-2xl md:text-3xl text-gray-300 mb-4">
            Software Engineer
          </p>
          
          <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Specializing in AI, Computer Vision, and Business Intelligence
          </p>

          <div className="flex flex-wrap gap-4 justify-center mb-12">
            <a href="https://github.com/Hazem-Rekik" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition-all hover:scale-105">
              <Github className="w-5 h-5" />
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/hazem-rekik/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg transition-all hover:scale-105">
              <Linkedin className="w-5 h-5" />
              LinkedIn
            </a>
            <button onClick={() => scrollToSection('contact')} className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 rounded-lg transition-all hover:scale-105">
              <Mail className="w-5 h-5" />
              Contact Me
            </button>
          </div>

          <div className="animate-bounce">
            <ChevronDown className="w-8 h-8 mx-auto text-gray-400" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            About Me
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                I'm a passionate Software Engineer specializing in <span className="text-cyan-400 font-semibold">Artificial Intelligence</span>, <span className="text-blue-400 font-semibold">Computer Vision</span>, and <span className="text-purple-400 font-semibold">Business Intelligence</span>.
              </p>
              <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                Currently working on cutting-edge VFX and AI projects, I combine deep learning expertise with practical software engineering to build innovative solutions.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                With experience in full-stack development, data science, and cloud technologies, I'm always excited to tackle challenging problems and create impactful software.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800/50 backdrop-blur p-6 rounded-lg border border-slate-700 hover:border-blue-500 transition-all">
                <MapPin className="w-8 h-8 text-blue-400 mb-2" />
                <h3 className="font-semibold mb-1">Location</h3>
                <p className="text-gray-400">Mahdia, Tunisia</p>
              </div>
              <div className="bg-slate-800/50 backdrop-blur p-6 rounded-lg border border-slate-700 hover:border-cyan-500 transition-all">
                <GraduationCap className="w-8 h-8 text-cyan-400 mb-2" />
                <h3 className="font-semibold mb-1">Education</h3>
                <p className="text-gray-400">Software Engineering</p>
              </div>
              <div className="bg-slate-800/50 backdrop-blur p-6 rounded-lg border border-slate-700 hover:border-purple-500 transition-all">
                <Briefcase className="w-8 h-8 text-purple-400 mb-2" />
                <h3 className="font-semibold mb-1">Experience</h3>
                <p className="text-gray-400">+ 11 Months</p>
              </div>
              <div className="bg-slate-800/50 backdrop-blur p-6 rounded-lg border border-slate-700 hover:border-pink-500 transition-all">
                <Award className="w-8 h-8 text-pink-400 mb-2" />
                <h3 className="font-semibold mb-1">Certifications</h3>
                <p className="text-gray-400">AWS, CCNA</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Professional Experience
          </h2>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="bg-slate-800/50 backdrop-blur rounded-lg p-6 border border-slate-700 hover:border-blue-500 transition-all hover:transform hover:scale-[1.02]">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-lg">
                    {exp.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap justify-between items-start mb-2">
                      <div>
                        <h3 className="text-2xl font-bold text-white">{exp.title}</h3>
                        <p className="text-cyan-400 font-semibold">{exp.company}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-gray-400">{exp.period}</p>
                        <p className="text-gray-500 text-sm">{exp.location}</p>
                      </div>
                    </div>
                    
                    <p className="text-gray-300 mb-4">{exp.description}</p>
                    
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-400 mb-2">Key Achievements:</h4>
                      <ul className="list-disc list-inside space-y-1">
                        {exp.achievements.map((achievement, i) => (
                          <li key={i} className="text-gray-300">{achievement}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, i) => (
                        <span key={i} className="px-3 py-1 bg-slate-900 border border-slate-700 rounded-full text-sm text-cyan-400">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-slate-800/50 backdrop-blur rounded-lg overflow-hidden border border-slate-700 hover:border-blue-500 transition-all hover:transform hover:scale-105 group">
                <div className="p-6">
                  <div className="p-3 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-lg inline-block mb-4 group-hover:scale-110 transition-transform">
                    {project.icon}
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3 text-white">{project.title}</h3>
                  <p className="text-gray-300 mb-4">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, i) => (
                      <span key={i} className="px-2 py-1 bg-slate-900 border border-slate-700 rounded text-xs text-cyan-400">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-4">
                    {project.github && (
                      <a href={project.github} className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors">
                        <Github className="w-4 h-4" />
                        View on GitHub
                      </a>
                    )}
                    {!project.github && !project.link && (
                      <span className="text-gray-500 text-sm">Confidential / No public repo</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Skills & Expertise
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {Object.entries(skills).map(([category, skillList], index) => (
              <div key={index} className="bg-slate-800/50 backdrop-blur rounded-lg p-6 border border-slate-700 hover:border-blue-500 transition-all">
                <h3 className="text-xl font-bold mb-4 text-cyan-400">{category}</h3>
                <div className="space-y-2">
                  {skillList.map((skill, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-blue-400" />
                      <span className="text-gray-300">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-slate-800/50 backdrop-blur rounded-lg p-6 border border-slate-700">
            <h3 className="text-xl font-bold mb-4 text-cyan-400 flex items-center gap-2">
              <Award className="w-6 h-6" />
              Certifications
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
              {certifications.map((cert, i) => (
                <div key={i} className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                  <span className="text-gray-300">{cert}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 grid md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-blue-600 to-cyan-600 p-6 rounded-lg text-center">
              <Code className="w-12 h-12 mx-auto mb-2" />
              <p className="text-2xl font-bold">Python & AI</p>
              <p className="text-sm">Core Expertise</p>
            </div>
            <div className="bg-gradient-to-br from-purple-600 to-pink-600 p-6 rounded-lg text-center">
              <Rocket className="w-12 h-12 mx-auto mb-2" />
              <p className="text-2xl font-bold">10+</p>
              <p className="text-sm">Projects & Internships</p>
            </div>
            <div className="bg-gradient-to-br from-cyan-600 to-blue-600 p-6 rounded-lg text-center">
              <Award className="w-12 h-12 mx-auto mb-2" />
              <p className="text-2xl font-bold">AWS & CCNA</p>
              <p className="text-sm">Certified Professional</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <p className="text-gray-300 text-lg mb-12">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <a href="mailto:rekikhazem1@gmail.com" className="bg-slate-800/50 backdrop-blur p-6 rounded-lg border border-slate-700 hover:border-blue-500 transition-all hover:transform hover:scale-105">
              <Mail className="w-8 h-8 text-blue-400 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Email</h3>
              <p className="text-gray-400 text-sm">rekikhazem1@gmail.com</p>
            </a>
            
            <a href="tel:+21652180462" className="bg-slate-800/50 backdrop-blur p-6 rounded-lg border border-slate-700 hover:border-cyan-500 transition-all hover:transform hover:scale-105">
              <Phone className="w-8 h-8 text-cyan-400 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Phone</h3>
              <p className="text-gray-400 text-sm">+216 52 180 462</p>
            </a>
            
            <div className="bg-slate-800/50 backdrop-blur p-6 rounded-lg border border-slate-700 hover:border-purple-500 transition-all hover:transform hover:scale-105">
              <MapPin className="w-8 h-8 text-purple-400 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Location</h3>
              <p className="text-gray-400 text-sm">Mahdia, Tunisia</p>
            </div>
          </div>

          <div className="flex justify-center gap-4">
            <a href="https://github.com/Hazem-Rekik" target="_blank" rel="noopener noreferrer" className="p-4 bg-slate-800 hover:bg-slate-700 rounded-full transition-all hover:scale-110">
              <Github className="w-6 h-6" />
            </a>
            <a href="https://www.linkedin.com/in/hazem-rekik/" target="_blank" rel="noopener noreferrer" className="p-4 bg-blue-600 hover:bg-blue-500 rounded-full transition-all hover:scale-110">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="mailto:rekikhazem1@gmail.com" className="p-4 bg-cyan-600 hover:bg-cyan-500 rounded-full transition-all hover:scale-110">
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-slate-800">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">
            © 2026 Hazem Rekik. Built with React & Tailwind CSS.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Available for remote work and relocation
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;