const NAVLIST = [
  {
    name: 'Home',
    href: '#home',
  },
  {
    name: 'About',
    href: '#about',
  },
  {
    name: 'Skills',
    href: '#skills',
  },
  {
    name: 'Projects',
    href: '#projects',
  },
  {
    name: 'Contact',
    href: '#contact',
  },
];

const experiences = [
  {
    role: "Technical Manager - Mobile Application Team",
    period: "Mar 2023 - Jun 2025",
    company: "Naxum Online Marketing Services LLC | Las Vegas NV - Remote",
    points: [
      "Lead the technical delivery of multiple mobile applications using React Native with PHP/Laravel.",
      "Designed and maintained scalable REST APIs and optimized backend performance.",
      "Coordinated cross‐functional remote teams, conducting code reviews and enforcing best practices.",
      "Improved app stability and performance through proactive monitoring and refactoring.",
      "Collaborated with stakeholders to translate business requirements into technical solutions."
    ]
  },
  {
    role: "Frontend Developer",
    period: "Jul 2022 - Feb 2023",
    company: "Crowdbotics LLC | US Freelance - Remote",
    points: [
      "Developed and maintained web and mobile applications using React.js and React Native.",
      "Implemented RESTful APIs and integrated third-party services.",
      "Optimized application performance and responsiveness."
    ]
  },
  {
    role: "Frontend Developer",
    period: "Feb 2022 - May 2022",
    company: "RedTringle Software | India - Remote",
    points: [
        "Built mobile UI components for an Event Management App using React Native.",
        "Implemented RESTful APIs and integrated third-party services.",
        "Collaborated with clients to gather requirements and deliver tailored solutions."
    ],
  },
  {
    role: "Full-Stack Developer",
    period: "May 2021 - Feb 2022",
    company: "Mogrex Nigeria Ltd. | Wuse II Abuja - OnSite",
    points: [
        "Developed and maintained web applications using React.js for frontend and Node.js/Express for backend.",
        "Designed and implemented RESTful APIs to support frontend functionalities.",
        "Delivered multiple projects aligned with business milestones."
    ],
  },
  {
    role: "Full-Stack Developer",
    period: "Feb 2021 - Apr 2021",
    company: "TribeSquare Limited | Jabi Abuja - OnSite",
    points: [
        "Enhanced and implemented new features for mobile and web applications.",
        "Worked with React Native and Laravel to deliver production‐ready solutions.",
        "Improved application usability and performance."
    ],
  },
  {
    role: "Full-Stack Developer",
    period: "Jan 2017 - Mar 2019",
    company: "Gamji Nigeria Limited | Jabi Abuja - Site",
    points: [
        "Developed a store management system for internal company use.",
        "Built backend logic using PHP/Laravel and relational databases.",
        "Ensured system reliability and data accuracy."
    ],
  },
  {
    role: "Project Coordinator (Volunteer)",
    period: "Mar 2015 - Mar 2019",
    company: "Asmau Foundation for Orphans | Kogi - Site",
    points: [
        "Coordinated humanitarian projects for orphans and underprivileged communities.",
        "Managed logistics, volunteer teams, and resource allocation.",
        "Ensured successful project execution and community impact."
    ],
  },
  {
    role: "Software Engineer",
    period: "Feb 2013 - Feb 2015",
    company: "AMFISLMMF First Link Nigeria Ltd | Kogi - Site",
    points: [
        "Developed an e‐examination system for secondary schools.",
        "Utilized PHP and MySQL to create a robust and user-friendly platform.",
        "Provided training and support to end-users."
    ],
  },
];

const skills = [
  { name: 'HTML5', level: 99, icon: 'html' },
  { name: 'CSS3', level: 99, icon: 'css' },
  { name: 'JavaScript', level: 95, icon: 'javascript' },
  { name: 'TypeScript', level: 90, icon: 'typescript' },
  { name: 'React', level: 99, icon: 'react' },
  { name: 'Node.js', level: 90, icon: 'nodejs' },
  { name: 'Express.js', level: 90, icon: 'express' },
  { name: 'PHP', level: 90, icon: 'php' },
  { name: 'Laravel', level: 90, icon: 'laravel' },
  { name: 'MySQL', level: 80, icon: 'mysql' },
  { name: 'Git', level: 99, icon: 'git' },
  { name: 'MongoDB', level: 85, icon: 'mongodb' },
];

const projects = [
  {
    name: 'PatDoc',
    description: 'A telemedicine platform connecting patients with doctors for virtual consultations and health management.',
    image: 'patdoc.png',
    link: 'https://patdocapp.com',
  },
  {
    name: 'Naxum Mobile App',
    description: 'A mobile application for Naxum Online Marketing Services, providing marketing solutions and services on the go.',
    image: 'naxum-app.png',
    link: 'https://naxum.com',
  },
  {
    name: 'CashX Mobile App',
    description: 'A React web and mobile application for CashX, enabling users to exchange digital money and physical cash.',
    image: 'cashx-app.png',
    link: 'https://cashx-admin.web.app',
  },
  {
    name: 'Event Management App',
    description: 'A React Native application for managing events, including scheduling, ticketing, and attendee engagement.',
    image: 'event-app.png',
    link: '#',
  },
  {
    name: 'Store Management System',
    description: 'A comprehensive store management system for inventory tracking, sales management, and reporting.',
    image: 'store-management.png',
    link: '#',
  },
  {
    name: 'E-Examination System',
    description: 'An online examination platform for secondary schools, enabling secure and efficient testing processes.',
    image: 'e-exam.png',
    link: '#',
  }
];

export { NAVLIST, experiences, skills, projects }