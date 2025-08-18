
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["Java", "Kotlin", "Python", "JavaScript", "TypeScript", "HCL"],
      color: "bg-blue-100 text-blue-800"
    },
    {
      title: "Cloud & DevOps",
      skills: ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "Terraform", "Jenkins", "GitHub Actions", "Cloudflare"],
      color: "bg-green-100 text-green-800"
    },
    {
      title: "AI/ML Technologies",
      skills: ["Machine Learning", "Deep Learning", "LangChain", "LangGraph", "LangSmith", "OpenAI", "Prompt Engineering", "Neural Networks", "Model Training", "Context Engineering"],
      color: "bg-purple-100 text-purple-800"
    },
    {
      title: "Backend Frameworks",
      skills: ["Spring Boot", "FastAPI", "Express.js", "Nest.js", "Node.js", "Microservices", "RESTful APIs", "WebSockets"],
      color: "bg-orange-100 text-orange-800"
    },
    {
      title: "Databases",
      skills: ["PostgreSQL", "MySQL", "MongoDB", "Neo4j", "Firebase", "Supabase", "SQLite"],
      color: "bg-teal-100 text-teal-800"
    },
    {
      title: "Frontend Technologies",
      skills: ["React", "Redux", "HTML/CSS", "Axios", "React Router", "Next.js"],
      color: "bg-pink-100 text-pink-800"
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Technical Skills</h2>
          <p className="text-xl text-gray-600">
            A comprehensive toolkit for building modern, scalable applications
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-xl text-gray-900">
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge 
                      key={skillIndex} 
                      className={`${category.color} hover:scale-105 hover:shadow-sm transition-all duration-200`}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
