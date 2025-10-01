export const personalInfo = {
  name: "Sri Venkata Sai Ramesh Ganisetti",
  title: "ServiceNow Developer || CSA || CAD",
  email: "sairamesh033@gmail.com",
  phone: "+91-8978663787",
  linkedin: "https://www.linkedin.com/in/sri-venkata-sai-ramesh-ganisetti-1924b3256/",
  github: "https://github.com/sairamesh445",
  resumeLink: "https://drive.google.com/file/d/1PlgAQvQCkUkVqqXFLhrocmQ4WRVBSl_g/view?usp=drivesdk",
  profileImage: `${process.env.PUBLIC_URL}/ramesh-profile.jpg`,
  summary: "ServiceNow Developer with Experience on ITSM and Custom Applications.\n2x certified (CSA, CAD) with expertise in Scripting, Integrations.\nSkilled in building Custom Applications, Workflows",
  objective: "Aspiring to build a successful career as a ServiceNow Developer by leveraging my technical skills and platform knowledge to develop scalable applications, streamline IT processes, and contribute to the organization’s digital transformation and service excellence.",
  location: "Amalapuram, Andhra Pradesh - 533222"
};

export const experience = [
  {
    id: "EXP001",
    company: "Coforge",
    role: "ServiceNow Developer",
    location: "Pune, Maharashtra",
    period: "Aug 2024 – Present",
    status: "Active",
    details: [
      "Developed and Customized ServiceNow Applications using UI Builder to deliver tailored user experiences.",
      "Created REST Messages to take the data from other systems to keep the data into different tables within the platform.",
      "Worked on Script Includes, Business Rules, Client Scripts, Scheduled Jobs, System Properties, Flow Designer, Auto Flush, Fix Scripts and more to develop the features.",
      "Having practical experience on Service Portal and creating good looking Customized UI Components.",
      "Good Knowledge about following best practices in ServiceNow while working on Scoped Applications.",
      "Led and supported multiple Successful Go-Lives, ensuring smooth transitions from development to production with minimal disruption.",
      "Developed and managed Service Catalog Items and Record Producers with dynamic variables and scripts for improved self-service."
    ]
  }
];

export const projects = [
  {
    id: "PROJ001",
    name: "E-Bonding Integration (Self-Driven)",
    description: "Instance-to-instance integration using REST Message and Scripted REST APIs.",
    details: [
      "Created REST Messages to insert records into another instance with authenticated endpoints.",
      "Used POST with dynamic JSON payloads; triggered from Async Insert Business Rule.",
      "Implemented PATCH and DELETE methods to perform Update and Delete operations; completed unit testing."
    ],
    technologies: ["REST Message", "Scripted REST", "Business Rules"],
    link: "#",
    status: "Completed",
    favorite: false
  },
  {
    id: "PROJ002",
    name: "Market Place Using ServiceNow (Self-Driven)",
    description: "Scoped app with Service Portal and Workspace UX for approvals and operations.",
    details: [
      "Created tables: Products, Seller, Buyer; implemented business rules for processing.",
      "Built Flows, UI Actions, Client Scripts, and custom widgets to enhance functionality.",
      "Developed a Service Portal with dynamic widgets and product visualizations; created a Workspace for approvers.",
      "Authored ATF tests for portal, tables, forms, and UI actions; maintained scope hygiene."
    ],
    technologies: ["Scoped App", "Service Portal", "Workspace", "Flows", "ATF"],
    link: "#",
    status: "Completed",
    favorite: false
  }
];

export const education = [
  {
    id: "EDU001",
    institution: "Bonam Venkata Chalamayya Engineering College, Odalarevu",
    degree: "Bachelor of Technology - Electronics and Communication Engineering",
    period: "2020 – 2024",
    status: "Completed"
  }
];

export const certifications = [
  { id: "CERT001", name: "Certified System Administrator (CSA)", issuer: "ServiceNow", category: "ServiceNow", status: "Active" },
  { id: "CERT002", name: "Certified Application Developer (CAD)", issuer: "ServiceNow", category: "ServiceNow", status: "Active" },
  { id: "CERT003", name: "Career Essentials in Software Development", issuer: "Microsoft & LinkedIn", category: "Software Development", status: "Completed" },
  { id: "CERT004", name: "Java Fundamental Concepts", issuer: "Coursera", category: "Java", status: "Completed" },
  { id: "CERT005", name: "Java (Basic)", issuer: "HackerRank", category: "Java", status: "Completed" },
  { id: "CERT006", name: "Programming Using Java", issuer: "Infosys Springboard", category: "Java", status: "Completed" },
  { id: "CERT007", name: "SQL (Intermediate)", issuer: "HackerRank", category: "SQL", status: "Completed" },
  { id: "CERT008", name: "HTML5 and CSS3 Advanced Training", issuer: "Infosys Springboard", category: "Web Development", status: "Completed" }
];

export const skills = {
  "Platform Module": ["ServiceNow"],
  "Processes": ["ITSM", "Custom App Development", "Integrations", "Service Catalog", "Workspace", "ServiceNow ATF"],
  "UX Components": ["UI Builder (Workspace)", "Service Portal", "Dashboards"],
  "Development": ["Flow Designer", "Business Rules", "Client Scripts", "Script Includes", "Scripted REST API", "Email Scripts"],
  "Integrations": ["REST API", "Scripted REST APIs"],
  "Security": ["ACLs", "Roles"],
  "Testing & Deployment": ["ATF", "Update Sets", "Instance Cloning"],
  "Configuration": ["Tables", "Forms", "Catalog Items", "Notifications", "UI Policies", "UI Actions", "Email Templates"],
  "Process Methodology": ["Agile", "Sprint-based Development", "Go-Live Support", "Documentation"],
  "Data Archival & Cleanup": ["Archive & Destroy Rules", "Auto Flush Rules"]
};

export const technologies = {
  "Programming": ["Java"],
  "Web Development": ["JavaScript", "HTML", "CSS", "XML"],
  "Database": ["SQL"],
  "Framework": ["Bootstrap"],
};

export const virtualAgentResponses = {
  help: {
    message: "I can help you explore Ramesh's profile. Type the below commands in **All navigator at top left**",
    options: [
      "experience.list - View work experience records",
      "education.list - View education records",
      "certifications.list - View ServiceNow certifications",
      "projects_built.list - View project portfolio",
      "snow_skills.list - View ServiceNow skills",
      "tech_worked_on.list - View technologies",
      "sys_user_has_a_contact.list - View contact information"
    ],
    //recruiterNote: "**A note to recruiters: Vaibhav is actively looking for new opportunities and is available to join immediately.**"
  },
  certifications: {
    message: "Ramesh holds 5 core ServiceNow certifications  ",
    data: certifications
  },
  experience: {
    message: "Here's a summary of Ramesh's work experience:",
    data: experience
  },
  projects: {
    message: "Ramesh has built several innovative ServiceNow integrations:",
    data: projects
  }
};

// Navigation menu items
export const navigationItems = [
  {
    category: "Portfolio Management",
    items: [
      { name: "Work Experience", table: "u_experience", icon: "Briefcase" },
      { name: "Projects Built", table: "u_projects_built", icon: "FolderOpen" }
    ]
  },
  {
    category: "Education & Credentials", 
    items: [
      { name: "Education", table: "u_education", icon: "GraduationCap" },
      { name: "Certifications", table: "u_certifications", icon: "Award" }
    ]
  },
  {
    category: "Service Management",
    items: [
      { name: "Knowledge", table: "u_snow_skills", icon: "BookOpen" },
      { name: "Technologies", table: "u_tech_worked_on", icon: "Monitor" }
    ]
  },
  {
    category: "System", 
    items: [
      { name: "Contact Info", table: "sys_user_has_a_contact", icon: "Mail" }
    ]
  }
];