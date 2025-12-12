
import { Project, Experience, Skill, Education, Certification } from './types';

export const RESUME_DATA = {
  name: "Raj Singh",
  title: "BCA Student & IT Professional",
  about: "Motivated and tech-savvy BCA fresher with a strong interest in IT support, system management, and emerging technologies. Eager to apply academic knowledge and problem-solving skills to real-world challenges while learning from industry professionals and growing into a skilled IT professional.",
  email: "mrgraj0143@gmail.com",
  phone: "+91 8574774697",
  linkedin: "https://www.linkedin.com/in/raj-singh-076808375",
  location: "Kanpur, U.P-208001",
};

export const SKILLS: Skill[] = [
  {
    category: "Networking & IT Support",
    items: ["LAN/WAN/MAN", "Server Administration", "Hardware/Software Installation", "Active Directory"]
  },
  {
    category: "Programming",
    items: ["Python", "C", "C++", "JavaScript", "HTML5", "CSS", "Node.js", "Express.js"]
  },
  {
    category: "Databases & Tools",
    items: ["SQL", "Tableau", "Git/GitHub", "VS Code", "MS Office"]
  },
  {
    category: "Soft Skills",
    items: ["Communication", "Problem Solving", "Critical Thinking", "Time Management"]
  }
];

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    role: "Data Analytics Job Simulation",
    company: "Deloitte (via Forage)",
    period: "Internship Simulation",
    description: [
      "Completed practical task modules demonstrating data analytics skills.",
      "Analyzed client data to identify key insights and trends.",
      "Communicated findings effectively through data visualization and reports."
    ],
    imageUrl: "images/certificate/deloitte.jpg",
    skills: ["Data Analytics", "Tableau", "Data Visualization", "Communication"],
    link: "https://www.theforage.com/"
  },
  {
    id: 2,
    role: "Solutions Architecture Job Simulation",
    company: "Amazon Web Services (AWS)",
    period: "Internship Simulation",
    description: [
      "Designed scalable and secure architecture solutions for cloud infrastructure.",
      "Demonstrated deep understanding of AWS core services and best practices.",
      "Applied cloud architecture principles to real-world scenarios."
    ],
    imageUrl: "images/certificate/aws.jpg",
    skills: ["AWS", "Cloud Architecture", "Scalability", "Security"],
    link: "https://www.theforage.com/"
  }
];

export const EDUCATION: Education[] = [
  {
    id: 1,
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Chhatrapati Shahu Ji Maharaj University",
    period: "2023 – 2026",
    description: "Pursuing Bachelor's degree with a focus on computer applications, software development, and system programming. Maintaining a strong academic record with a current CGPA of 6.53.",
    imageUrl: "images/certificate/bca.jpg",
    tags: ["Computer Science", "Software Development", "System Administration"]
  },
  {
    id: 2,
    degree: "Intermediate (12th Standard)",
    institution: "Gyan Bharti M.S. Inter College",
    period: "2023",
    description: "Completed Higher Secondary education with 73%, focusing on core science and mathematics subjects that built the foundation for my technical career.",
    imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1000&auto=format&fit=crop",
    tags: ["Mathematics", "Physics", "Chemistry"]
  },
  {
    id: 3,
    degree: "High School (10th Standard)",
    institution: "Gyan Bharti M.S. Inter College",
    period: "2020",
    description: "Completed Secondary education with 70.3%, demonstrating consistent academic performance and a keen interest in computer science early on.",
    imageUrl: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1000&auto=format&fit=crop",
    tags: ["Science", "Mathematics", "Computer Basics"]
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: 1,
    title: "Introduction to Generative AI Studio",
    issuer: "Google Cloud & Simplilearn",
    date: "July 10, 2025",
    description: "Successfully completed the online course covering Generative AI models and Google Cloud's AI suite. Demonstrated initiative and commitment to deepening skills. Certificate Code: 8601709.",
    imageUrl: "images/certificate/ai.jpg",
    tags: ["GenAI", "Google Cloud", "Simplilearn"],
    credentialUrl: "#"
  },
  {
    id: 2,
    title: "Certificate of Appreciation",
    issuer: "DevTown",
    date: "2023",
    description: "Recognized for active participation and excellence in web development workshops supported by MSME & Startup India. Developed responsive web components.",
    imageUrl: "images/certificate/dev.jpg",
    tags: ["Web Development", "Frontend", "MSME"],
    credentialUrl: "#"
  },
  {
    id: 3,
    title: "Volunteer - National Conference on Innovative AI",
    issuer: "IIT Kanpur",
    date: "2024",
    description: "Volunteered for the National Conference on Innovative AI Solutions for Sustainable Cities. Assisted in event management and engaged with industry leaders.",
    imageUrl: "images/certificate/volunteer.jpg",
    tags: ["Leadership", "Event Management", "AI"],
    credentialUrl: "#"
  },
  {
    id: 4,
    title: "Sustainability E-Learning",
    issuer: "Nestlé",
    date: "2025",
    description: "Completed comprehensive training on corporate sustainability practices, environmental impact reduction, and sustainable supply chain management.",
    imageUrl: "images/certificate/nestle.jpg",
    tags: ["Sustainability", "Environment", "Corporate Responsibility"],
    credentialUrl: "#"
  }
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Searchify",
    description: "A full-stack intelligent search engine. Features include multi-format file upload (PDFs, docs, images), parallel search execution, and Gemini API integration for contextual summaries.",
    technologies: ["React", "Node.js", "Express", "Gemini API", "Tailwind"],
    imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop",
    demoUrl: "#",
    repoUrl: "#"
  },
  {
    id: 2,
    title: "Portfolio V1",
    description: "A modern, responsive personal portfolio website designed to showcase my skills and projects, featuring a Gemini-powered chatbot.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Gemini API"],
    imageUrl: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1000&auto=format&fit=crop",
    demoUrl: "#",
    repoUrl: "#"
  }
];

// System prompt for the Gemini Chatbot
export const GEMINI_SYSTEM_INSTRUCTION = `
You are an AI assistant for Raj Singh's portfolio website. 
You are helpful, professional, and concise. 
Your goal is to answer questions about Raj based strictly on the provided resume data.

Resume Data:
${JSON.stringify(RESUME_DATA)}
Skills: ${JSON.stringify(SKILLS)}
Experience: ${JSON.stringify(EXPERIENCE)}
Education: ${JSON.stringify(EDUCATION)}
Projects: ${JSON.stringify(PROJECTS)}
Certifications: ${JSON.stringify(CERTIFICATIONS)}

Guidelines:
1. If asked about contact info, provide the email, phone or LinkedIn from the data.
2. If asked about specific skills, check the Skills array.
3. If asked about availability, say Raj is currently studying BCA (Final Year) and is open to opportunities.
4. Keep answers brief (under 100 words) unless asked for details.
5. Be friendly and enthusiastic about Raj's potential as an IT professional.
`;
