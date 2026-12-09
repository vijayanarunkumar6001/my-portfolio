

export const profile = {
  name: "Vijayan Arun Kumar",
  title: "Java Developer | Spring Boot",
  intro:
    "Software Engineer with 3 years of experience in application development and production support, specializing in Java, Spring Boot, REST APIs, Hibernate/JPA, and SQL. Skilled in developing and troubleshooting applications, debugging complex issues, performing root cause analysis, and resolving production incidents. Strong understanding of backend development, database operations, and API integration, with a focus on delivering reliable, scalable, and efficient software solutions.",
  location: "Bengaluru, India",
  email: "elangoarunkumar132@gmail.com",
  linkedin: "https://linkedin.com/in/vijayan-arunkumar",
  github: "",
  whatsapp: "918465863158",
  phone: "+918465863158",
};

export const skillGroups = [
  { group: "Core Java", items: ["Java", "OOP", "Collections", "Streams API", "Exception Handling", "Multithreading"] },
  { group: "Backend", items: ["Spring Boot", "REST APIs", "Hibernate", "JPA", "Spring Security", "JWT"] },
  { group: "Database", items: ["MySQL", "MS SQL Server", "PostgreSQL (Basic)", "SQL Joins", "Subqueries", "Indexes"] },
  { group: "Tools", items: ["Git", "GitHub", "Bitbucket", "Eclipse IDE", "IntelliJ IDEA", "Maven", "Postman", "Swagger"] },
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
  "CI/CD":1.2,
  "REST APIs":1
  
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
  "CI/CD":"CI_CD.png",
  "REST APIs":"REST_APIs.png"
  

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
      "Java backend development: worked alongside the Java Development Lead on assigned tasks, building and enhancing backend modules with Java, Spring Boot, JPA/Hibernate and MySQL, from understanding requirements through implementation, testing and delivery.",
      "Spring Boot layered architecture: developed REST APIs using the Controller, Service and Repository layers, with Hibernate/JPA for entity mapping, relationships and database operations.",
      "Database work: wrote SQL queries (joins, subqueries) on MySQL and MS SQL Server, validated API responses against database records, and investigated data discrepancies behind application issues.",
      "Version control and builds: used Git and Bitbucket for branching, commits and code collaboration, and Maven for build automation and dependency management.",
      "Dependencies and libraries: hands-on practice with key Spring Boot starters and libraries, including Spring Web, Spring Data JPA, Spring Security, the MySQL and SQL Server JDBC drivers, Validation, Lombok, JUnit, and Swagger/OpenAPI for API documentation.",
      "Security: worked with Spring Security and JWT-based authentication to secure REST endpoints, with a foundation in OAuth 2.0 concepts.",
      "API testing and documentation: tested and validated endpoints with Postman, and used Swagger to document and explore APIs.",
      "Wider stack exposure: learned how Redis caching and Apache Kafka messaging support performance and communication between services, studied microservices architecture, and picked up React with HTML, CSS and JavaScript fundamentals to coordinate with front-end developers on API contracts and data.",
      "Application support: handled client tickets from analysis to closure, including reproducing issues, root cause analysis (RCA), applying fixes, verifying them, and closing tickets with clear documentation.",
      "Independent project ownership: individually owned a client application on the Progress OpenEdge/ABL platform, covering requirement analysis, development, enhancements, debugging, testing, issue resolution, user and module-level access management, and XML/JSON data handling.",
      "Process automation: built an Excel Add-in that turns a manual task of a couple of hours into a single click, and scheduled recurring jobs with Windows Batch scripts and Task Scheduler so they run automatically at set times.",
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

export const certificates = [
  {
    file: "image1.jpg",
    title: "Java (Basic) Certificate",
    url: "https://www.hackerrank.com/certificates/1717bc30669e",
  },
  {
    file: "image2.jpg",
    title: "Java Programming",
    url: "https://www.mygreatlearning.com/certificate/LKIOCWTR?referrer_code=GL98GIETDL9Z4",
  },
  {
    file: "image3.png",
    title: "Java Introduction",
    url: "https://www.learntube.ai/share-certificate/mskill/JAV1932022314111",
  },
   {
    file: "image4.jpg",
    title: "Microsoft AI Community Day",
  },
];
