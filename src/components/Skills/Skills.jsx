import React from 'react';
import './skills.css';

const skillsData = [
  {
    category: "Programming Languages",
    skills: [
      "Java 17",
      "JavaScript",
      "TypeScript",
      "SQL"
    ]
  },
  {
    category: "Frontend Technologies",
    skills: [
      "HTML5",
      "CSS3",
      "Angular",
      "React.js",
      "Bootstrap"
    ]
  },
  {
    category: "Backend Technologies",
    skills: [
      "Spring Boot",
      "Spring MVC",
      "Spring Security",
      "Spring Data JPA",
      "Hibernate",
      "RESTful APIs"
    ]
  },
  {
    category: "Database",
    skills: [
      "MySQL"
    ]
  },
  {
    category: "Security & Authentication",
    skills: [
      "JWT Authentication",
      "Role-Based Access Control (RBAC)"
    ]
  },
  {
    category: "Development Tools",
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "VS Code",
      "IntelliJ IDEA",
      "Maven"
    ]
  }
];

export function Skills() {
  return (
    <div className="skills-container">
      <h2 className="section-title">Skills</h2>

      {skillsData.map((category) => (
        <div key={category.category}>
          <h3 className="skills-title">
            {category.category}
          </h3>

          <div className="skills-grid">
            {category.skills.map((skill) => (
              <span key={skill} className="skill-tag">
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}