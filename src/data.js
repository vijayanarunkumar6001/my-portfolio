

export const profile = {
  name: "Vijayan Arun Kumar",
  title: "Java Developer | Spring Boot",
  intro:
    "Software Engineer with 3 years of experience in Java, Spring Boot, REST APIs, Hibernate/JPA and SQL, with strong skills in debugging, production support and root cause analysis.",
  location: "Bengaluru, India",
  email: "elangoarunkumar132@gmail.com",
  linkedin: "https://linkedin.com/in/vijayan-arunkumar",
  github: "",
};

export const skillGroups = [
  { group: "Core Java", items: ["Java", "OOP", "Collections", "Streams API", "Exception Handling", "Multithreading"] },
  { group: "Backend", items: ["Spring Boot", "REST APIs", "Hibernate", "JPA", "Spring Security", "JWT"] },
  { group: "Database", items: ["MySQL", "MS SQL Server", "PostgreSQL (Basic)", "SQL Joins", "Subqueries", "Indexes"] },
  { group: "Tools", items: ["Git", "GitHub", "Bitbucket", "Maven", "IntelliJ IDEA", "Postman", "Swagger", "Eclipse IDE"] },
  { group: "Practices", items: ["API Testing", "JUnit", "Debugging", "Root Cause Analysis", "Agile / Scrum"] },
  { group: "Additional", items: ["Docker", "CI/CD", "AWS", "Redis (Exposure)", "Kafka (Exposure)", "Progress OpenEdge/ABL"] },
];

// skill name -> image file name inside src/assets/icons
// extra zoom for icons that still look small (1 = normal, 1.5 = 50% bigger)
export const iconZoom = {
  "JPA": 1.4,
  "JWT": 1.3,  
  "API Testing": 1.5,
  "Debugging": 1.5,
  "Multithreading": 1.2,
  "SQL Joins": 1.5,
  "Subqueries":1.5,
  "Indexes":1.5,
  "Root Cause Analysis":1.5,
  "Agile / Scrum":1.2,
  "Progress OpenEdge/ABL":1.2,
  "CI/CD":1.2
  
};
// skill name -> image file name inside src/assets/icons
export const customIconFiles = {
  "JPA": "JPA.png",
  "JWT": "JWT.png",  
  "API Testing": "API_Testing.png",
  "Debugging": "Debugging.png",
  "SQL Joins":"SQL_Joins.png",
  "Subqueries":"Subqueries.png",
  "Indexes":"Indexes.png",
  "Multithreading":"Multithreading.png",
  "Root Cause Analysis":"Root_Cause_Analysis.png",
  "Agile / Scrum":"Agile_Scrum.png",
  "Progress OpenEdge/ABL":"Progress_OpenEdge_ABL.png",
  "CI/CD":"CI_CD.png"
  

};
export const iconMap = {
  // Core Java
  "Java": "devicon-java-plain colored",
  "OOP": "devicon-java-plain colored",
  "Collections":"devicon-java-plain colored",
  "Streams API":"devicon-java-plain colored",
  "Exception Handling": "devicon-java-plain colored",
  "Multithreading":"devi    con-java-plain colored",
  

  // Backend
  "Spring Boot": "devicon-spring-plain colored",
  "Spring Security": "devicon-spring-plain colored",
  "Hibernate": "devicon-hibernate-plain colored",


  // Database
  "MySQL": "devicon-mysql-plain colored",
  "MS SQL Server": "devicon-microsoftsqlserver-plain colored",
  "PostgreSQL (Basic)": "devicon-postgresql-plain colored",

  // Tools
  "Git": "devicon-git-plain colored",
  "GitHub": "devicon-github-original colored",
  "Bitbucket": "devicon-bitbucket-original colored",
  "Maven": "devicon-maven-plain colored",
  "IntelliJ IDEA": "devicon-intellij-plain colored",
  "Eclipse IDE": "devicon-eclipse-plain colored",
  "Postman": "devicon-postman-plain colored",
  "Swagger": "devicon-swagger-plain colored",

  // Practices
  "JUnit": "devicon-junit-plain colored",

  // Additional
  "Docker": "devicon-docker-plain colored",
  "AWS": "devicon-amazonwebservices-plain-wordmark colored",
  "Redis (Exposure)": "devicon-redis-plain colored",
  "Kafka (Exposure)": "devicon-apachekafka-original colored",  
};

export const experience = [
  {
    role: "Software Engineer",
    company: "Socius IGB R&D, Bengaluru",
    period: "Apr 2023 – Mar 2026",
    points: [
      "Worked with the Java Development Lead on backend tasks using Java, Spring Boot, REST APIs and SQL, including development, debugging and problem-solving.",
      "Used MySQL and MS SQL Server for queries, data validation and investigating application issues.",
      "Tested APIs with Postman, documented them with Swagger, and used Git, Bitbucket and Maven for version control and builds.",
      "Collaborated with front-end developers to coordinate backend changes and provide API endpoints and data.",
      "Independently handled development and production support for a client-assigned Progress OpenEdge/ABL application, from requirement analysis to issue resolution.",
      "Investigated production issues, performed root cause analysis and supported performance improvements.",
      "Automated recurring procedures with Windows Batch and Task Scheduler, and wrote technical documentation and handover materials.",
    ],
  },
];

export const achievements = [
  "Reduced client issue response time by 40% through efficient debugging and root cause analysis.",
  "Developed a custom Excel Add-in to automate business processes and improve user productivity.",
  "Automated recurring application procedures, reducing manual effort.",
];

export const projects = [
  {
    title: "Logistics Management Application",
    description:
      "Built and enhanced RESTful APIs with Spring Boot controllers, services and repositories. Used Hibernate/JPA for data access, and validated API responses against database records with SQL.",
    tech: ["Java", "Spring Boot", "Hibernate/JPA", "MySQL", "Swagger"],
    link: "",
  },
  {
    title: "Client Application (Progress OpenEdge/ABL)",
    description:
      "Independently handled enhancements, debugging, testing and production support, including user and module-level access management and XML/JSON data handling.",
    tech: ["Progress OpenEdge/ABL", "XML/JSON", "Windows Batch"],
    link: "",
  },
  {
    title: "Excel Add-in for Process Automation",
    description:
      "A custom Excel Add-in that automates business processes and improves user productivity.",
    tech: ["Excel Add-in", "Automation"],
    link: "",
  },
];

export const education = {
  degree: "Bachelor of Technology – Information Technology",
  college: "Sri Venkateswara College of Engineering, Tirupati (JNTUA)",
  year: "2022",
  score: "73%",
};