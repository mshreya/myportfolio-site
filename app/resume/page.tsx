import { FaDownload } from "react-icons/fa"; 

export const metadata = {
  title: "Resume",
  description: "Resume",
};

export default function Resume() {
  return (
    <section>
      {/* Skills Section */}
      <h1 className="mt-8 mb-4 text-2xl font-medium tracking-tight">Skills</h1>
      {Object.entries({
        Languages: ["Java", "Python", "TypeScript", "JavaScript", "SQL"],
        Frontend: ["Angular", "React"],
        Backend: ["Spring Boot", "FastAPI", "Django", "Node.js", "REST APIs"],
        Databases: ["MySQL", "PostgreSQL", "MongoDB", "Oracle"],
        "Cloud & DevOps": ["AWS", "Docker", "Jenkins", "GitHub Actions", "LaunchDarkly"],
        "Testing & Tools": ["JUnit", "Mockito", "Git", "Jira"],
      }).map(([category, skills]) => (
        <div key={category} className="mb-5">
          <h2 className="mb-2 font-medium">{category}</h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span key={skill} className="bg-gray-200 dark:bg-neutral-800 px-3 py-2 rounded-md">{skill}</span>
            ))}
          </div>
        </div>
      ))}

      {/* Resume Section */}
      <h1 className="mt-12 mb-4 text-2xl font-medium tracking-tight">Resume</h1>
      <div>
        <a
          href="/software_dev_resume.pdf"  // Replace with your actual resume path
          download="software_dev_resume.pdf"
        >
          <button className="px-4 py-2 bg-green-500 text-white rounded-md flex items-center gap-2 hover:bg-green-400 transition-all">
            <FaDownload />
            Download Resume
          </button>
        </a>
      </div>
    </section>
  );
}
