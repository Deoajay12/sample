import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, Github, Linkedin, Mail, Phone, Download, ExternalLink, 
  Code, Palette, Smartphone, Globe, Star, Award, Users, Coffee,
  ArrowRight, ChevronDown, MapPin, Calendar, Eye, Heart,
  Zap, Target, Lightbulb, Rocket, Sparkles, MousePointer
} from 'lucide-react';

// Enhanced Projects Data
const projectsData = [
  {
    id: 1,
    title: "E-Commerce Platform",
    subtitle: "Full-Stack Shopping Experience",
    description: "A comprehensive e-commerce platform featuring advanced product filtering, secure payment processing, real-time inventory management, and an intuitive admin dashboard.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop&crop=entropy&auto=format",
    technologies: ["React", "Node.js", "MongoDB", "Stripe", "Tailwind CSS", "Redis"],
    github: "https://github.com",
    live: "https://example.com",
    featured: true,
    stats: { views: "12.5K", likes: "892", stars: "156" },
    category: "Full-Stack",
    duration: "3 months",
    team: "4 members"
  },
  {
    id: 2,
    title: "Task Management Suite",
    subtitle: "Collaborative Productivity Tool",
    description: "An advanced task management application with real-time collaboration, drag-and-drop kanban boards, time tracking, and team analytics.",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop&crop=entropy&auto=format",
    technologies: ["React", "Firebase", "Material-UI", "Redux", "Socket.io"],
    github: "https://github.com",
    live: "https://example.com",
    featured: true,
    stats: { views: "8.3K", likes: "654", stars: "89" },
    category: "Productivity",
    duration: "4 months",
    team: "3 members"
  },
  {
    id: 3,
    title: "Weather Intelligence Hub",
    subtitle: "Advanced Weather Analytics",
    description: "A sophisticated weather dashboard providing hyper-local forecasts, climate analytics, weather alerts, and interactive meteorological data visualization.",
    image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600&h=400&fit=crop&crop=entropy&auto=format",
    technologies: ["React", "TypeScript", "D3.js", "OpenWeather API", "PWA"],
    github: "https://github.com",
    live: "https://example.com",
    featured: false,
    stats: { views: "5.7K", likes: "423", stars: "67" },
    category: "Data Visualization",
    duration: "2 months",
    team: "2 members"
  },
  {
    id: 4,
    title: "Creative Portfolio Studio",
    subtitle: "Next-Gen Portfolio Experience",
    description: "An innovative portfolio platform with immersive 3D elements, smooth animations, dynamic content loading, and advanced performance optimizations.",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop&crop=entropy&auto=format",
    technologies: ["React", "Three.js", "Framer Motion", "Tailwind CSS", "WebGL"],
    github: "https://github.com",
    live: "https://example.com",
    featured: false,
    stats: { views: "9.1K", likes: "712", stars: "134" },
    category: "Creative",
    duration: "2.5 months",
    team: "Solo Project"
  }
];

// Enhanced Skills Data
const skillsData = [
  {
    category: "Frontend Development",
    skills: [
      { name: "React & Next.js", level: 92, icon: <Code className="w-6 h-6" />, color: "from-blue-500 to-cyan-500" },
      { name: "JavaScript/TypeScript", level: 88, icon: <Code className="w-6 h-6" />, color: "from-yellow-500 to-orange-500" },
      { name: "HTML5 & CSS3", level: 95, icon: <Palette className="w-6 h-6" />, color: "from-red-500 to-pink-500" },
      { name: "Tailwind CSS", level: 90, icon: <Palette className="w-6 h-6" />, color: "from-teal-500 to-green-500" }
    ]
  },
  {
    category: "Backend & Tools",
    skills: [
      { name: "Node.js & Express", level: 78, icon: <Code className="w-6 h-6" />, color: "from-green-500 to-emerald-500" },
      { name: "MongoDB & Firebase", level: 75, icon: <Code className="w-6 h-6" />, color: "from-green-600 to-lime-500" },
      { name: "Git & GitHub", level: 85, icon: <Github className="w-6 h-6" />, color: "from-gray-600 to-gray-800" },
      { name: "Responsive Design", level: 93, icon: <Smartphone className="w-6 h-6" />, color: "from-blue-600 to-purple-600" }
    ]
  }
];

// Experience Data
const experienceData = [
  {
    id: 1,
    title: "Senior Frontend Developer",
    company: "Tech Innovations Inc.",
    duration: "Jan 2023 - Present",
    location: "San Francisco, CA",
    type: "Full-time",
    description: "Leading frontend development initiatives for enterprise-level applications, mentoring junior developers, and architecting scalable React solutions.",
    achievements: [
      "Improved application performance by 40% through code optimization",
      "Led a team of 4 developers on major product redesign",
      "Implemented automated testing reducing bugs by 60%",
      "Mentored 3 junior developers to senior positions"
    ],
    technologies: ["React", "TypeScript", "GraphQL", "AWS", "Docker"]
  },
  {
    id: 2,
    title: "Frontend Developer",
    company: "Digital Solutions Ltd.",
    duration: "Jun 2022 - Dec 2022",
    location: "New York, NY",
    type: "Full-time",
    description: "Developed responsive web applications and collaborated with cross-functional teams to deliver high-quality user experiences.",
    achievements: [
      "Built 15+ responsive web applications",
      "Collaborated with UX team to improve user satisfaction by 35%",
      "Implemented CI/CD pipelines reducing deployment time by 50%",
      "Optimized SEO resulting in 25% increase in organic traffic"
    ],
    technologies: ["React", "JavaScript", "SCSS", "Node.js", "MongoDB"]
  }
];

// Testimonials Data
const testimonialsData = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "Product Manager",
    company: "Tech Innovations Inc.",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b526?w=100&h=100&fit=crop&crop=face&auto=format",
    content: "Alex is an exceptional developer who consistently delivers high-quality work. His attention to detail and problem-solving skills are outstanding.",
    rating: 5
  },
  {
    id: 2,
    name: "Michael Rodriguez",
    role: "Lead Designer", 
    company: "Creative Agency Co.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face&auto=format",
    content: "Working with Alex was a pleasure. He brings designs to life with pixel-perfect precision and adds valuable technical insights.",
    rating: 5
  }
];

// ZIP Download Function
const createZipFile = () => {
  const resumeContent = `
ALEX JOHNSON - SENIOR FRONTEND DEVELOPER
========================================

CONTACT INFORMATION
📧 Email: alex.johnson@email.com
📱 Phone: +1 (555) 123-4567
💼 LinkedIn: linkedin.com/in/alexjohnson
🔗 GitHub: github.com/alexjohnson
🌐 Portfolio: alexjohnson.dev

PROFESSIONAL SUMMARY
Passionate Senior Frontend Developer with 2+ years of experience creating exceptional digital experiences. 
Specialized in React ecosystem, modern JavaScript, and performance optimization.

TECHNICAL SKILLS
• Frontend: React, Next.js, TypeScript, JavaScript (ES6+)
• Styling: Tailwind CSS, SCSS, CSS-in-JS, Responsive Design
• Backend: Node.js, Express, REST APIs, GraphQL
• Database: MongoDB, Firebase, Prisma
• Tools: Git, Docker, AWS, Vercel, Webpack

PROFESSIONAL EXPERIENCE

Senior Frontend Developer | Tech Innovations Inc. | Jan 2023 - Present
• Leading frontend development for enterprise applications serving 50K+ users
• Improved application performance by 40% through advanced optimization
• Mentored 3 junior developers with 100% promotion rate
• Architected scalable React solutions reducing development time by 30%

Frontend Developer | Digital Solutions Ltd. | Jun 2022 - Dec 2022
• Developed 15+ responsive web applications using React
• Collaborated with UX team improving user satisfaction by 35%
• Implemented CI/CD pipelines reducing deployment time by 50%
• Optimized SEO achieving 25% increase in organic traffic

FEATURED PROJECTS
1. E-Commerce Platform - Comprehensive online store with payment integration
2. Task Management Suite - Collaborative productivity tool with real-time updates
3. Weather Intelligence Hub - Advanced weather analytics with ML predictions
4. Creative Portfolio Studio - Award-winning portfolio with 3D elements

EDUCATION & CERTIFICATIONS
• Bachelor of Science in Computer Science | State University | 2017-2021
• React Advanced Certification | Meta | 2023
• JavaScript Algorithms and Data Structures | freeCodeCamp | 2022
`;

  const downloadZip = () => {
    try {
      let content = "🎯 ALEX JOHNSON - PORTFOLIO PACKAGE\n";
      content += "=" .repeat(50) + "\n";
      content += "📅 Generated: " + new Date().toLocaleDateString() + "\n";
      content += "🚀 Senior Frontend Developer Portfolio\n";
      content += "=" .repeat(50) + "\n\n";
      content += resumeContent;
      content += "\n\n🎉 Thank you for your interest!\n";
      content += "📧 Contact: alex.johnson@email.com";

      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Alex_Johnson_Portfolio.txt';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      alert('🎉 Portfolio downloaded successfully!');
    } catch (error) {
      alert('❌ Download failed. Please try again.');
    }
  };

  return downloadZip;
};

// Main Portfolio Component
const Counter = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [animatedStats, setAnimatedStats] = useState({
    experience: 0,
    projects: 0,
    clients: 0,
    awards: 0
  });

  const downloadPortfolioZip = createZipFile();

  // Animated stats counter
  useEffect(() => {
    const targets = { experience: 2, projects: 25, clients: 50, awards: 5 };
    const duration = 2000;
    const steps = 60;

    Object.keys(targets).forEach(key => {
      let current = 0;
      const increment = targets[key] / steps;
      
      const timer = setInterval(() => {
        current += increment;
        if (current >= targets[key]) {
          current = targets[key];
          clearInterval(timer);
        }
        setAnimatedStats(prev => ({ ...prev, [key]: Math.floor(current) }));
      }, duration / steps);
    });
  }, []);

  // Project loading simulation
  useEffect(() => {
    const loadProjects = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1500));
      setProjects(projectsData);
      setIsLoading(false);
    };
    loadProjects();
  }, []);

  // Testimonial carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonialsData.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Scroll tracking
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'experience', 'skills', 'projects', 'testimonials', 'contact'];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  // Navigation Component
  const NavBar = () => (
    <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              <Sparkles className="inline w-6 h-6 mr-2 text-blue-600" />
              Alex Johnson
            </h1>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {['Home', 'About', 'Experience', 'Skills', 'Projects', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeSection === item.toLowerCase()
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                      : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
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
              className="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-2 rounded-lg"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {['Home', 'About', 'Experience', 'Skills', 'Projects', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                  activeSection === item.toLowerCase()
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-700 hover:text-blue-600 hover:bg-gray-100'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );

  // Hero Section
  const Hero = () => (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <div className="relative mb-12">
            <div className="w-56 h-56 mx-auto rounded-full bg-gradient-to-r from-blue-500 to-purple-500 p-2 hover:scale-105 transition-transform duration-500">
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face&auto=format"
                  alt="Alex Johnson"
                  className="w-52 h-52 rounded-full object-cover"
                />
              </div>
            </div>
          </div>
          
          <div className="mb-8">
            <p className="text-lg text-blue-600 font-medium mb-2">Hello, I'm</p>
            <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 mb-4">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Alex Johnson
              </span>
            </h1>
            <h2 className="text-2xl sm:text-3xl font-semibold text-gray-700 mb-6">
              Senior Frontend Developer
            </h2>
          </div>
          
          <p className="text-xl text-gray-600 mb-12 max-w-4xl mx-auto">
            Crafting exceptional digital experiences with 
            <span className="text-blue-600 font-semibold"> 2+ years </span>
            of expertise in React, TypeScript, and modern web technologies.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">{animatedStats.experience}+</div>
              <div className="text-gray-600 text-sm">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">{animatedStats.projects}+</div>
              <div className="text-gray-600 text-sm">Projects</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-pink-600 mb-2">{animatedStats.clients}+</div>
              <div className="text-gray-600 text-sm">Clients</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-cyan-600 mb-2">{animatedStats.awards}+</div>
              <div className="text-gray-600 text-sm">Awards</div>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
            <button
              onClick={() => scrollToSection('projects')}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              <span className="flex items-center">
                <Rocket className="w-5 h-5 mr-2" />
                View My Work
              </span>
            </button>
            
            <button
              onClick={() => scrollToSection('contact')}
              className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-blue-600 hover:text-white transition-all duration-300"
            >
              <span className="flex items-center">
                <Mail className="w-5 h-5 mr-2" />
                Get In Touch
              </span>
            </button>
          </div>
          
          <div className="flex justify-center space-x-6">
            <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors">
              <Github className="w-6 h-6" />
            </a>
            <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors">
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );

  // About Section
  const About = () => (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            About <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Me</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Passionate about creating exceptional digital experiences
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop&crop=entropy&auto=format"
              alt="Coding"
              className="rounded-lg shadow-xl"
            />
            <div className="absolute -top-4 -right-4 bg-white rounded-full p-3 shadow-lg">
              <Code className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Frontend Developer & Innovation Enthusiast</h3>
            <p className="text-gray-600 mb-6">
              With over 2 years of experience in frontend development, I specialize in creating modern, 
              responsive web applications using React, JavaScript, and modern CSS frameworks. I'm passionate 
              about writing clean, maintainable code and staying up-to-date with the latest web technologies.
            </p>
            
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              <div className="flex items-center">
                <Award className="w-5 h-5 text-blue-600 mr-3" />
                <span className="text-gray-700">2+ years experience</span>
              </div>
              <div className="flex items-center">
                <Target className="w-5 h-5 text-purple-600 mr-3" />
                <span className="text-gray-700">25+ projects completed</span>
              </div>
              <div className="flex items-center">
                <Users className="w-5 h-5 text-green-600 mr-3" />
                <span className="text-gray-700">50+ happy clients</span>
              </div>
              <div className="flex items-center">
                <Coffee className="w-5 h-5 text-orange-600 mr-3" />
                <span className="text-gray-700">1000+ cups of coffee</span>
              </div>
            </div>
            
            <button 
              onClick={downloadPortfolioZip}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              <span className="flex items-center">
                <Download className="w-4 h-4 mr-2" />
                Download Resume
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );

  // Experience Section
  const Experience = () => (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            My <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Journey</span>
          </h2>
          <p className="text-lg text-gray-600">Professional experience and career growth</p>
        </div>
        
        <div className="space-y-8">
          {experienceData.map((exp, index) => (
            <div key={exp.id} className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{exp.title}</h3>
                  <h4 className="text-lg font-semibold text-blue-600 mb-2">{exp.company}</h4>
                  <div className="flex items-center text-gray-500 text-sm space-x-4">
                    <span className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {exp.duration}
                    </span>
                    <span className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {exp.location}
                    </span>
                  </div>
                </div>
                <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full mt-2 md:mt-0">
                  {exp.type}
                </span>
              </div>
              
              <p className="text-gray-600 mb-6">{exp.description}</p>
              
              <div className="mb-6">
                <h5 className="font-semibold text-gray-900 mb-3">Key Achievements:</h5>
                <ul className="space-y-2">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-start">
                      <Star className="w-4 h-4 text-yellow-500 mr-2 mt-1 flex-shrink-0" />
                      <span className="text-gray-600">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
                  <span key={tech} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  // Skills Section
  const Skills = () => (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Skills & <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Expertise</span>
          </h2>
          <p className="text-lg text-gray-600">Technical proficiencies and core competencies</p>
        </div>
        
        <div className="space-y-12">
          {skillsData.map((category) => (
            <div key={category.category} className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900 text-center">{category.category}</h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <div className="flex items-center mb-4">
                      <div className={`text-white p-3 rounded-lg bg-gradient-to-r ${skill.color}`}>
                        {skill.icon}
                      </div>
                      <div className="ml-4 flex-1">
                        <h4 className="text-lg font-semibold text-gray-900">{skill.name}</h4>
                      </div>
                      <span className="text-xl font-bold text-gray-400">{skill.level}%</span>
                    </div>
                    
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${skill.color} transition-all duration-1000 ease-out`}
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  // Projects Section
  const Projects = () => (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Featured <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-lg text-gray-600">A showcase of my recent work and passion projects</p>
        </div>
        
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent"></div>
            <p className="mt-4 text-gray-600 font-medium">Loading amazing projects...</p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div key={project.id} className="bg-white rounded-lg shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover hover:scale-110 transition-transform duration-300"
                  />
                  
                  {project.featured && (
                    <div className="absolute top-4 left-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                      ⭐ Featured
                    </div>
                  )}
                  
                  <div className="absolute top-4 right-4 bg-white/90 text-gray-700 px-3 py-1 rounded-full text-sm">
                    {project.category}
                  </div>
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center justify-between text-white text-sm">
                        <span className="flex items-center">
                          <Eye className="w-4 h-4 mr-1" />
                          {project.stats.views}
                        </span>
                        <span className="flex items-center">
                          <Heart className="w-4 h-4 mr-1" />
                          {project.stats.likes}
                        </span>
                        <span className="flex items-center">
                          <Star className="w-4 h-4 mr-1" />
                          {project.stats.stars}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-blue-600 font-medium mb-3">{project.subtitle}</p>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-700">Duration:</span>
                      <span className="text-gray-600 ml-2">{project.duration}</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Team:</span>
                      <span className="text-gray-600 ml-2">{project.team}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex space-x-4">
                    <a
                      href={project.github}
                      className="flex-1 inline-flex items-center justify-center text-gray-600 hover:text-blue-600 transition-colors py-2 px-4 border border-gray-300 rounded-lg hover:border-blue-300"
                    >
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </a>
                    <a
                      href={project.live}
                      className="flex-1 inline-flex items-center justify-center bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 px-4 rounded-lg hover:shadow-lg transition-shadow"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );

  // Testimonials Section
  const Testimonials = () => (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            What People <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Say</span>
          </h2>
          <p className="text-lg text-gray-600">Feedback from clients and colleagues</p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 text-center">
            <div className="mb-6">
              <img
                src={testimonialsData[currentTestimonial].image}
                alt={testimonialsData[currentTestimonial].name}
                className="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-white shadow-lg"
              />
              <div className="flex justify-center mb-4">
                {[...Array(testimonialsData[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
            </div>
            
            <blockquote className="text-xl text-gray-700 italic mb-6">
              "{testimonialsData[currentTestimonial].content}"
            </blockquote>
            
            <div>
              <div className="font-semibold text-gray-900">{testimonialsData[currentTestimonial].name}</div>
              <div className="text-blue-600">{testimonialsData[currentTestimonial].role}</div>
              <div className="text-gray-600">{testimonialsData[currentTestimonial].company}</div>
            </div>
          </div>
          
          <div className="flex justify-center mt-8 space-x-2">
            {testimonialsData.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentTestimonial ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );

  // Contact Section
  const Contact = () => (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Get In <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className="text-lg text-gray-600">Let's discuss your next project or collaboration</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Let's Connect</h3>
            <p className="text-gray-600 mb-8">
              I'm always interested in hearing about new opportunities and interesting projects. 
              Whether you have a question or just want to say hi, feel free to reach out!
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center">
                <Mail className="w-5 h-5 text-blue-600 mr-4" />
                <span className="text-gray-700">alex.johnson@email.com</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-blue-600 mr-4" />
                <span className="text-gray-700">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center">
                <Linkedin className="w-5 h-5 text-blue-600 mr-4" />
                <span className="text-gray-700">linkedin.com/in/alexjohnson</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Your Name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="your.email@example.com"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Your message..."
                ></textarea>
              </div>
              
              <button
                onClick={() => alert('Thank you for your message! I\'ll get back to you soon.')}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                Send Message
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  // Footer
  const Footer = () => (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">Alex Johnson</h3>
          <p className="text-gray-400 mb-6">Senior Frontend Developer</p>
          
          <div className="flex justify-center space-x-6 mb-8">
            <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
              <Github className="w-6 h-6" />
            </a>
            <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
              <Mail className="w-6 h-6" />
            </a>
          </div>
          
          <div className="border-t border-gray-800 pt-8">
            <p className="text-gray-400 text-sm">
              © 2025 Alex Johnson. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );

  return (
    <div className="min-h-screen bg-white">
      <NavBar />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
};

export default Counter;