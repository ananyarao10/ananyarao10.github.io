import { NavLink } from 'react-router-dom';
import React, { useState } from 'react';
import './Experiences.css';
import logo from '../logo.png';

const experiences = [
  {
    date: "JUN 2026 - Present",
    title: "Software Engineer I",
    company: "McMaster Carr",
    description: `I am currently a part of the mcmaster.ai team, where we are developing an AI assistant that helps industrial customers find exactly what they need from our catalog of over 1 million products.`,
    tech: ["C#", "React", "Python"],
    link: "https://www.mcmaster.com/"
  },
  {
    date: "JUN 2025 - AUG 2025",
    title: "Software Engineering Intern",
    company: "JP MORGAN CHASE & CO",
    description: `Developed of a full-stack web application to monitor the real-time health and availability of critical asset and wealth management applications. Integrated caching to reduce latency, and rearchitected the monitoring pipeline with aggregation to reduce alert fatigue. The application was successfully deployed and is actively being used across internal teams to improve operational visibility and response time. Building on that success, I architected a second full-stack tool to streamline the scheduling and delivery of asset performance reports. I deployed and integrated the solution into the firm's main client review application.`,
    tech: ["React", "Jules/Jenkins", "Spring Boot"],
    link: "https://careers.jpmorgan.com/global/en/students/programs/software-engineer-summer"
  },
  {
    date: "JUN 2024 - AUG 2024",
    title: "Software Engineering Intern",
    company: "JP MORGAN CHASE & CO",
    description: "Developed deployed a full-stack application to manage concurrent trade queues using AWS Lambda, API Gateway, Spring Boot, React, and Terraform, resulting in a 70% improvement in operational efficiency for internal production support teams. I also built a secure log-searching Lambda function capable of processing millions of encrypted Datadog logs using custom regex-based transformations; this tool was integrated into the production dashboard to resolve a critical, time-sensitive internal issue.",
    tech: ["Python", "Spring Boot", "React", "AWS", "Apache Kafka", "Terraform"],
    link: "https://careers.jpmorgan.com/global/en/students/programs/software-engineer-summer"
  },
  {
    date: "APR 2024 - SEP 2024",
    title: "Tracks and Workshops Director",
    company: "HACKRICE 14",
    description: "HackRice is Rice's student-led hackathon that attracts over 400 participants each year from various universities. I spearheaded creation of the three different tracks (Game Development, Education, and Healthcare) and led workshops about AI & AWS, Mathworks, Professional/Career Development, and Game Development.",
    tech: ["PyGame", "Python", "Git", "Public Speaking", "Event Coordination"],
    link: "https://www.hackrice.com/"
  },
  {
    date: "DEC 2023 - MAY 2026",
    title: "Webmagister",
    company: "JONES RESIDENTIAL COLLEGE",
    description: "Ensuring up-to-date content, managing/maintaining the website, and implementing improvements to enhance user experience.",
    tech: ["React", "NodeJS", "Netlify", "Figma"],
    link: "https://jones.rice.edu/"
  },
  {
    date: "APR 2023 - SEP 2023",
    title: "PR and Registration Director",
    company: "HACKRICE 13",
    description: "HackRice is Rice's student-led hackathon that attracts over 400 participants each year from various universities.I directed our outreach campaigns, managed registration logistics, and spearheaded initiatives that led to a record-breaking number of project submissions and registered attendees.",
    tech: ["Advertising and Marketing", "Graphic Design", "Canva", "Event Coordination"],
    link: "https://www.hackrice.com/"
  },
  {
    date: "AUG 2023 - MAY 2027",
    title: "Student Computing Consultant",
    company: "OFFICE OF INFORMATION AND TECHNOLOGY",
    description: "As an SCC, I provide in-person support and trouble-shooting assistance to students, faculty, and staff at Rice with a variety of technology-related issues. I also continuously monitor our help request dashboard and respond asynchronously to questions.",
    tech: ["Problem Solving", "Communication", "Customer Service"],
    link: "https://oit.rice.edu/"
  }
];

const Experiences = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleCardClick = (index) => {
    setActiveIndex(index === activeIndex ? 0 : index);
  };

  return (
    <div className="App">
        <nav className="nav-bar">
          <NavLink to="/" className="logo-link">
            <img src={logo} alt="Logo" className="logo-image" />
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}
          >
            ABOUT
          </NavLink>
          <NavLink
            to="/projects"
            className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}
          >
            PROJECTS
          </NavLink>
          <NavLink
            to="/experiences"
            className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}
          >
            EXPERIENCES
          </NavLink>
          <NavLink
            to="https://medium.com/@ananya.rao_39962"
            target="_blank" 
            rel="noreferrer"
            className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}
          >
            BLOG
          </NavLink>
        </nav>
        <h2 className='instructions'>click a dot to learn more about an experience!</h2>
      <main className="timeline-container">
        {experiences.map((exp, idx) => (
            <div className={`timeline-item ${activeIndex === idx ? 'active' : ''}`} key={idx} onClick={() => handleCardClick(idx)}>
            <div className="timeline-left">
              <div className={`timeline-date ${activeIndex === idx ? 'active-date' : ''}`}>{exp.date}</div>
              <div className={`timeline-dot ${activeIndex === idx ? 'active-date' : ''}`}>+</div>
            </div>
            <div className={`timeline-content ${activeIndex === idx ? 'expanded' : ''}`}>
              <h3 className='position'>{exp.title}</h3>
              <a href={exp.link} className='company' target='blank'>{exp.company}</a>
              <p>{exp.description}</p>
              <div className="tech-tags">
                {exp.tech.map((t, i) => (
                  <span className="tech-tag" key={i}>{t}</span>
                ))}
              </div>
            </div>
          </div>          
        ))}
      </main>
    </div>
  );
};

export default Experiences;
