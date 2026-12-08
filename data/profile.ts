export interface Profile {
  name: string;
  role: string;
  tagline: string;
  location: string;
  email: string;
  phone: string;
  education: {
    degree: string;
    institution: string;
    location: string;
    period: string;
    cgpa: string;
    highlights: string[];
  };
  summary: string;
  socials: {
    github: string;
    linkedin: string;
    leetcode: string;
  };
  availability: string;
}

export const profileData: Profile = {
  name: "Sanket Kumar",
  role: "Full-Stack Developer",
  tagline:
    "Final-year CSE student building full-stack and AI-powered web apps — from React frontends to Node.js APIs, Redis-backed job queues, and SQL/NoSQL data layers.",
  location: "Rohini, Delhi, India 110085",
  email: "0sanket0kumar@gmail.com",
  phone: "+91-93899-99620",
  education: {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Bhagwan Parshuram Institute of Technology",
    location: "Delhi, India",
    period: "2023 – 2027",
    cgpa: "9.05 / 10",
    highlights: [
      "9.05 / 10 cumulative CGPA",
      "400+ Data Structures & Algorithms problems solved on LeetCode & GeeksforGeeks",
      "Coursework in DSA, OOP, DBMS, Operating Systems, and Computer Networks",
    ],
  },
  summary:
    "Final-year Computer Science student (BPIT, Delhi — 9.05 CGPA) who builds full-stack and AI-powered applications with React, Next.js, Node.js, Express, PostgreSQL, MongoDB, and Redis. Shipped a MERN e-commerce platform for a retail client, trained and deployed ML forecasting models, and built a BullMQ job-queue service with retries and rate limiting. 400+ DSA problems solved, with a solid grounding in OOP, DBMS, operating systems, and backend design.",
  socials: {
    github: "https://github.com/SanketManav9620",
    linkedin: "https://www.linkedin.com/in/sanket-manav-325b23279/",
    leetcode: "https://leetcode.com/u/Sanket_kumar_/",
  },
  availability: "Open to SDE & Full-Stack roles (2027 graduate)",
};
