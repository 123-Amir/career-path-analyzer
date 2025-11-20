export interface RoleSkill {
  name: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  priority: number;
}

export interface CareerRole {
  name: string;
  description: string;
  skills: RoleSkill[];
}

export interface LearningPhase {
  phaseNumber: number;
  phaseName: string;
  topics: string[];
  durationWeeks: number;
}

export interface CareerRoadmap {
  role: string;
  phases: LearningPhase[];
}

export const careerRoles: Record<string, CareerRole> = {
  'full stack developer': {
    name: 'Full Stack Developer',
    description: 'Build complete web applications from frontend to backend, managing databases, servers, and user interfaces.',
    skills: [
      { name: 'HTML', level: 'intermediate', priority: 1 },
      { name: 'CSS', level: 'intermediate', priority: 2 },
      { name: 'JavaScript', level: 'advanced', priority: 3 },
      { name: 'React', level: 'advanced', priority: 4 },
      { name: 'Node.js', level: 'advanced', priority: 5 },
      { name: 'Express', level: 'intermediate', priority: 6 },
      { name: 'SQL', level: 'intermediate', priority: 7 },
      { name: 'MongoDB', level: 'intermediate', priority: 8 },
      { name: 'REST APIs', level: 'advanced', priority: 9 },
      { name: 'Git', level: 'intermediate', priority: 10 },
      { name: 'Docker', level: 'beginner', priority: 11 },
      { name: 'TypeScript', level: 'intermediate', priority: 12 },
    ]
  },
  'frontend developer': {
    name: 'Frontend Developer',
    description: 'Create responsive and interactive user interfaces, focusing on user experience and visual design.',
    skills: [
      { name: 'HTML', level: 'advanced', priority: 1 },
      { name: 'CSS', level: 'advanced', priority: 2 },
      { name: 'JavaScript', level: 'advanced', priority: 3 },
      { name: 'React', level: 'advanced', priority: 4 },
      { name: 'TypeScript', level: 'intermediate', priority: 5 },
      { name: 'Responsive Design', level: 'advanced', priority: 6 },
      { name: 'Tailwind CSS', level: 'intermediate', priority: 7 },
      { name: 'Redux', level: 'intermediate', priority: 8 },
      { name: 'Webpack', level: 'beginner', priority: 9 },
      { name: 'Git', level: 'intermediate', priority: 10 },
      { name: 'Accessibility', level: 'intermediate', priority: 11 },
      { name: 'Performance Optimization', level: 'intermediate', priority: 12 },
    ]
  },
  'backend developer': {
    name: 'Backend Developer',
    description: 'Design and maintain server-side logic, databases, and APIs that power web applications.',
    skills: [
      { name: 'Node.js', level: 'advanced', priority: 1 },
      { name: 'Python', level: 'advanced', priority: 2 },
      { name: 'Express', level: 'advanced', priority: 3 },
      { name: 'SQL', level: 'advanced', priority: 4 },
      { name: 'PostgreSQL', level: 'intermediate', priority: 5 },
      { name: 'MongoDB', level: 'intermediate', priority: 6 },
      { name: 'REST APIs', level: 'advanced', priority: 7 },
      { name: 'GraphQL', level: 'intermediate', priority: 8 },
      { name: 'Authentication', level: 'intermediate', priority: 9 },
      { name: 'Docker', level: 'intermediate', priority: 10 },
      { name: 'Redis', level: 'beginner', priority: 11 },
      { name: 'Git', level: 'intermediate', priority: 12 },
    ]
  },
  'devops engineer': {
    name: 'DevOps Engineer',
    description: 'Automate deployment processes, manage infrastructure, and ensure system reliability and scalability.',
    skills: [
      { name: 'Linux', level: 'advanced', priority: 1 },
      { name: 'Docker', level: 'advanced', priority: 2 },
      { name: 'Kubernetes', level: 'advanced', priority: 3 },
      { name: 'AWS', level: 'intermediate', priority: 4 },
      { name: 'CI/CD', level: 'advanced', priority: 5 },
      { name: 'Jenkins', level: 'intermediate', priority: 6 },
      { name: 'Terraform', level: 'intermediate', priority: 7 },
      { name: 'Bash', level: 'intermediate', priority: 8 },
      { name: 'Monitoring', level: 'intermediate', priority: 9 },
      { name: 'Git', level: 'intermediate', priority: 10 },
      { name: 'Python', level: 'beginner', priority: 11 },
      { name: 'Nginx', level: 'beginner', priority: 12 },
    ]
  },
  'data scientist': {
    name: 'Data Scientist',
    description: 'Extract insights from data using statistical analysis, machine learning, and data visualization.',
    skills: [
      { name: 'Python', level: 'advanced', priority: 1 },
      { name: 'Statistics', level: 'advanced', priority: 2 },
      { name: 'Pandas', level: 'advanced', priority: 3 },
      { name: 'NumPy', level: 'advanced', priority: 4 },
      { name: 'Machine Learning', level: 'advanced', priority: 5 },
      { name: 'SQL', level: 'intermediate', priority: 6 },
      { name: 'Data Visualization', level: 'intermediate', priority: 7 },
      { name: 'Scikit-learn', level: 'intermediate', priority: 8 },
      { name: 'TensorFlow', level: 'beginner', priority: 9 },
      { name: 'Jupyter', level: 'intermediate', priority: 10 },
      { name: 'Git', level: 'beginner', priority: 11 },
      { name: 'Big Data', level: 'beginner', priority: 12 },
    ]
  }
};

export const careerRoadmaps: Record<string, CareerRoadmap> = {
  'full stack developer': {
    role: 'Full Stack Developer',
    phases: [
      {
        phaseNumber: 1,
        phaseName: 'Frontend Fundamentals',
        topics: [
          'HTML5 semantic elements and structure',
          'CSS3 layouts (Flexbox, Grid)',
          'JavaScript ES6+ fundamentals',
          'DOM manipulation and events',
          'Responsive design principles',
          'Version control with Git basics'
        ],
        durationWeeks: 8
      },
      {
        phaseNumber: 2,
        phaseName: 'Advanced Frontend & Backend Basics',
        topics: [
          'React.js components and hooks',
          'State management with Redux or Context',
          'TypeScript basics',
          'Node.js fundamentals',
          'Express.js server setup',
          'REST API design',
          'SQL databases (PostgreSQL)',
          'MongoDB basics'
        ],
        durationWeeks: 12
      },
      {
        phaseNumber: 3,
        phaseName: 'Full Stack Integration & Deployment',
        topics: [
          'Authentication and authorization',
          'API security best practices',
          'Database optimization',
          'Docker containerization',
          'Cloud deployment (AWS, Heroku)',
          'CI/CD pipelines',
          'Testing (Jest, React Testing Library)',
          'Performance optimization',
          'Building production-ready applications'
        ],
        durationWeeks: 10
      }
    ]
  },
  'frontend developer': {
    role: 'Frontend Developer',
    phases: [
      {
        phaseNumber: 1,
        phaseName: 'Core Web Technologies',
        topics: [
          'HTML5 and semantic markup',
          'CSS3 advanced styling',
          'Flexbox and Grid layouts',
          'JavaScript fundamentals',
          'ES6+ features',
          'Git version control',
          'Browser DevTools'
        ],
        durationWeeks: 6
      },
      {
        phaseNumber: 2,
        phaseName: 'Modern Frontend Frameworks',
        topics: [
          'React.js ecosystem',
          'Component architecture',
          'Hooks and state management',
          'TypeScript integration',
          'Tailwind CSS or styled-components',
          'Redux or Zustand',
          'Form handling and validation',
          'API integration'
        ],
        durationWeeks: 10
      },
      {
        phaseNumber: 3,
        phaseName: 'Advanced Topics & Production',
        topics: [
          'Performance optimization techniques',
          'Accessibility (WCAG standards)',
          'SEO best practices',
          'Progressive Web Apps (PWA)',
          'Build tools (Vite, Webpack)',
          'Testing strategies',
          'Deployment and hosting',
          'Design systems and component libraries'
        ],
        durationWeeks: 8
      }
    ]
  },
  'backend developer': {
    role: 'Backend Developer',
    phases: [
      {
        phaseNumber: 1,
        phaseName: 'Server-Side Fundamentals',
        topics: [
          'Node.js runtime basics',
          'Python fundamentals',
          'HTTP protocols and methods',
          'Express.js framework',
          'SQL fundamentals',
          'Database design principles',
          'Git and GitHub'
        ],
        durationWeeks: 7
      },
      {
        phaseNumber: 2,
        phaseName: 'APIs and Data Management',
        topics: [
          'RESTful API design',
          'GraphQL basics',
          'PostgreSQL advanced queries',
          'MongoDB and NoSQL',
          'Authentication (JWT, OAuth)',
          'Authorization patterns',
          'Caching strategies (Redis)',
          'Data validation and sanitization'
        ],
        durationWeeks: 11
      },
      {
        phaseNumber: 3,
        phaseName: 'Scalability & Deployment',
        topics: [
          'Microservices architecture',
          'Docker and containerization',
          'Message queues (RabbitMQ, Kafka)',
          'API security best practices',
          'Load balancing',
          'Cloud platforms (AWS, Azure)',
          'Monitoring and logging',
          'Performance optimization',
          'Unit and integration testing'
        ],
        durationWeeks: 12
      }
    ]
  },
  'devops engineer': {
    role: 'DevOps Engineer',
    phases: [
      {
        phaseNumber: 1,
        phaseName: 'Linux and Infrastructure Basics',
        topics: [
          'Linux system administration',
          'Bash scripting',
          'Networking fundamentals',
          'Git version control',
          'Docker containers',
          'Virtual machines',
          'Cloud computing concepts'
        ],
        durationWeeks: 8
      },
      {
        phaseNumber: 2,
        phaseName: 'Automation and Orchestration',
        topics: [
          'Kubernetes orchestration',
          'CI/CD pipelines (Jenkins, GitLab CI)',
          'Infrastructure as Code (Terraform)',
          'Configuration management (Ansible)',
          'AWS services (EC2, S3, RDS)',
          'Container registries',
          'Automated testing in pipelines'
        ],
        durationWeeks: 12
      },
      {
        phaseNumber: 3,
        phaseName: 'Advanced Operations & Reliability',
        topics: [
          'Monitoring and alerting (Prometheus, Grafana)',
          'Logging systems (ELK stack)',
          'Security best practices',
          'High availability systems',
          'Disaster recovery',
          'Cost optimization',
          'Service mesh (Istio)',
          'GitOps workflows',
          'On-call and incident management'
        ],
        durationWeeks: 10
      }
    ]
  },
  'data scientist': {
    role: 'Data Scientist',
    phases: [
      {
        phaseNumber: 1,
        phaseName: 'Programming and Statistics Foundation',
        topics: [
          'Python programming basics',
          'NumPy and Pandas libraries',
          'Statistical concepts',
          'Probability theory',
          'Data cleaning and preprocessing',
          'Jupyter notebooks',
          'SQL for data analysis'
        ],
        durationWeeks: 9
      },
      {
        phaseNumber: 2,
        phaseName: 'Machine Learning Fundamentals',
        topics: [
          'Supervised learning algorithms',
          'Unsupervised learning techniques',
          'Scikit-learn library',
          'Model evaluation metrics',
          'Feature engineering',
          'Cross-validation',
          'Data visualization (Matplotlib, Seaborn)',
          'Exploratory data analysis'
        ],
        durationWeeks: 11
      },
      {
        phaseNumber: 3,
        phaseName: 'Advanced ML and Deployment',
        topics: [
          'Deep learning with TensorFlow/PyTorch',
          'Neural networks architecture',
          'Natural Language Processing',
          'Computer Vision basics',
          'Big Data tools (Spark)',
          'Model deployment and MLOps',
          'A/B testing',
          'Ethics in AI',
          'Real-world project portfolio'
        ],
        durationWeeks: 12
      }
    ]
  }
};
