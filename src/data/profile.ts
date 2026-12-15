export const profile = {
  name: "Rajat Malhotra",
  role: "Sr. Software Engineer",
  location: "Toronto, ON, Canada",
  email: "r24malho@uwaterloo.ca",
  github: "rajat-malhotra",
  tagline:
    "I build data platforms, cloud infrastructure and user-focused software, from backend services to interfaces.",
  summary: [
    "I'm a Senior Software Engineer who studied Computer Science at the University of Waterloo. I build data platforms, cloud infrastructure and web and mobile software, from interfaces to backend services.",
    "I care about clean, elegant interfaces, good user experience, and software that is tested and easy to maintain. I also enjoy leading teams and communities.",
  ],
  focus: [
    "Software development",
    "User experience & interface design",
    "Product management",
    "Debugging & testing",
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/rajat-malhotra" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/rajat-malhotra-391007122",
    },
    { label: "Twitter", href: "https://twitter.com/malhotrarajat36" },
    { label: "Instagram", href: "https://www.instagram.com/rjmalhotra23" },
  ],
  cv: "/Rajat_Malhotra_Resume.pdf",
};

export type Job = {
  title: string;
  org: string;
  period: string;
  points: string[];
  tech?: string[];
};

export const experience: Job[] = [
  {
    title: "Sr. Software Engineer",
    org: "Sun Life",
    period: "Jan 2025 – Present",
    points: [
      "First engineer on a new managed Snowflake team. Built the platform from scratch into a multi-environment GitOps setup (Terraform modules, Jenkins CD pipelines, least-privilege IAM, isolated per-workspace state, private connectivity in production), onboarding 10+ internal teams through PR-driven self-service.",
      "Built a declarative, YAML-driven batch ingestion framework that loads data from S3 into Snowflake-managed Iceberg tables, and delivered a Kafka-to-Snowflake Iceberg streaming pattern for mainframe data modernization.",
      "Designed a deny-by-default framework for governed Cortex AI access: opt-in capability flags, an approved model catalog, and self-service intake and admin Streamlit apps with approval queues and audit trails.",
      "Introduced tag-expression-based data access and sharing to a data mesh platform, which became an organization-wide standard and reduced the effort of adding new tags.",
      "Ran a proof of concept connecting Snowflake and AWS Glue catalogs with bidirectional tag-based access control, and advised on architecture for bringing Snowflake into the data mesh.",
      "Mentored co-op students and new engineers through pairing, code reviews and walkthroughs. Improved team velocity with Docusaurus documentation, reusable onboarding tasks and a pull request review bot.",
    ],
    tech: ["AWS", "Terraform", "Snowflake", "Apache Iceberg", "Kafka", "Jenkins", "Lambda", "Glue", "Streamlit"],
  },
  {
    title: "Software Engineer",
    org: "Sun Life",
    period: "Aug 2022 – Dec 2024",
    points: [
      "Designed and implemented a data mesh framework on AWS with Terraform and Lambda, using a lightweight serverless API framework to onboard workload accounts to the mesh and to create the policies that govern the central account and enable secure data sharing between producers and consumers.",
      "Built an automated onboarding pipeline that deploys CloudFormation templates and Lambda functions in sequence. It onboarded 600+ internal clients to a data mesh platform on AWS and became the foundation for the team's operations.",
      "Led the design of a self-serve Service Catalog product for S3 bucket lifecycle and policy management, adopted across the company.",
      "Led a migration from pipeline trusted roles to security roles, significantly improving turnaround time for onboarding new data producer and consumer accounts.",
      "Prototyped a data pseudonymization service and later mentored an engineer building it into a pilot.",
      "Built a local Kafka proof of concept with a data flow pipeline, and a reusable Jenkins CI pipeline for deploying AWS Glue jobs.",
      "Mentored two co-op students, introduced changelog-based release tracking across repositories, and wrote support guides and design documentation for the team.",
    ],
    tech: ["AWS", "CloudFormation", "Terraform", "Lambda", "Glue", "S3", "Kafka", "Jenkins", "Kubernetes"],
  },
  {
    title: "Software Engineering Intern",
    org: "Lifion by ADP · New York, United States",
    period: "Sep 2021 – Dec 2021",
    points: [
      "Engineered the Task Framework Dashboard with server-side filtering using Material-UI, Express, TypeScript and Knex.js, increasing the tool's efficiency by 40%.",
      "Used Node.js hot-shots to send event alerts to the Implementation Service Tool (IST) team via Datadog for system errors encountered by users of Lifion's platform.",
      "Migrated the Import Control Center client to Apollo Server 3.0.",
      "Designed and implemented unit tests with Jest.",
      "Took part in bi-weekly sprint planning and weekly grooming sessions for the IST team, supporting a platform serving over 920,000 ADP clients.",
    ],
    tech: ["TypeScript", "Node.js", "React", "Datadog", "Jira", "Jenkins CI/CD", "Kubernetes", "Amazon SQS"],
  },
  {
    title: "Software Engineer",
    org: "FinVentures Canada Inc · Kitchener, ON",
    period: "May 2020 – May 2021",
    points: [
      "Developed a financial advisor mobile app in Flutter using the MVC design pattern.",
      "Implemented a multithreaded server for online peer-to-peer coin exchange.",
      "Collaborated remotely with other teams on UI design and software architecture.",
      "Researched standards and protocols including ISO 20022 and ISO/IEC 19794, and wrote documentation for prototyped proof-of-concept solutions.",
      "Designed and ran 15 user interviews to test the hypothesis and the prototype.",
    ],
    tech: ["Flutter", "Cybersecurity", "Open banking", "AI/ML", "Payment gateways", "Blockchain / DLT", "Concurrency"],
  },
  {
    title: "Software Developer",
    org: "TD · Toronto, ON",
    period: "Jan 2019 – Apr 2019",
    points: [
      "Engineered a branch locator web app as part of a proof of concept, using TypeScript, Angular and Express.",
      "Implemented an Express server to fetch data from Google's location API and enable push notifications, improving the app's efficiency by 20%.",
      "Published the work on Confluence as a knowledge base for future web applications.",
    ],
    tech: ["TypeScript", "Angular", "Express"],
  },
];

export const education = [
  {
    title: "Bachelor of Computer Science (Honours)",
    org: "University of Waterloo, Canada",
    period: "2021",
    note: "Presidential Scholarship recipient. Finalist, UW ProdCon 2019. Volunteer leadership: President of the Mathematics Society (coordinated 25+ directors and 50+ volunteers) and Vice President of the Computer Science Club (grew event attendance 60%+).",
  },
];

export const skills: Record<string, string[]> = {
  Languages: ["TypeScript", "C++", "C", "Java", "Python", "Racket", "Dart", "HTML/CSS", "LaTeX"],
  "Frameworks & tools": ["React", "Angular", "Node.js", "Express", "Flutter", "Apollo/GraphQL", "Knex.js", "Jest", "Terraform", "Snowflake", "Kafka", "Iceberg", "AWS", "MySQL", "Docker", "Kubernetes", "Datadog", "Jenkins", "Git", "GitHub", "GitLab", "Linux"],
  Soft: ["Leadership", "Creativity", "Management", "Branding", "Marketing"],
};
