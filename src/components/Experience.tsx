
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase } from "lucide-react";

export const Experience = () => {
  const experiences = [
    {
      company: "Product Manager Accelerator",
      title: "AI Software Engineer Intern",
      period: "Feb 2025 - April 2025",
      description: "Led development of voice-first AI-powered EdTech platform",
      achievements: [
        "Selected as team lead to guide 3 developers, accelerating MVP delivery",
        "Designed Software Design Document and system architecture",
        "Built APIs using FastAPI and MongoDB with RBAC security",
        "Integrated Speech-to-Text, LLM, and Text-to-Speech with Langchain",
        "Implemented CI/CD pipelines with GitHub Actions on Google Cloud Run"
      ],
      technologies: ["FastAPI", "MongoDB", "Langchain", "Google Cloud Run", "GitHub Actions"]
    },
    {
      company: "Progressio Solutions",
      title: "Software Engineer",
      period: "July 2023 - Aug 2024",
      description: "Built scalable microservices and optimized cloud infrastructure",
      achievements: [
        "Optimized infrastructure implementation time by 50% with reusable Terraform modules",
        "Reduced AWS infrastructure costs by 30% through optimization",
        "Developed 5+ RESTful microservices with Kotlin and Spring Boot",
        "Built reusable microservices reducing development time by 40%",
        "Led client project delivery acceleration by 30%"
      ],
      technologies: ["Terraform", "AWS", "Azure", "Kotlin", "Spring Boot", "PostgreSQL", "Docker", "Kubernetes"]
    },
    {
      company: "ShopX",
      title: "Junior ReactJS Developer",
      period: "Nov 2022 - March 2023",
      description: "Frontend development for e-commerce platform",
      achievements: [
        "Implemented e-commerce website frontend using ReactJS",
        "Utilized Redux for state management following best practices",
        "Containerized and deployed frontend on AWS for high availability"
      ],
      technologies: ["React", "Redux", "AWS", "Docker"]
    },
    {
      company: "German University In Cairo",
      title: "Data Analyst Research Intern",
      period: "July 2022 - Oct 2022",
      description: "Supply chain data transformation and analysis",
      achievements: [
        "Built transformation pipeline for supply chain data to graph format",
        "Automated data extraction reducing manual effort by 30%",
        "Utilized NLP for data preprocessing and column matching"
      ],
      technologies: ["Python", "Neo4j", "Selenium", "NLP"]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Work Experience</h2>
          <p className="text-xl text-gray-600">
            Building impactful solutions across diverse industries and technologies
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Briefcase className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-xl text-gray-900">
                        {exp.title}
                      </CardTitle>
                      <p className="text-lg font-medium text-primary">
                        {exp.company}
                      </p>
                      <p className="text-sm text-gray-500">
                        {exp.period}
                      </p>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">
                  {exp.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {exp.achievements.map((achievement, achievementIndex) => (
                    <li key={achievementIndex} className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      <span className="text-gray-700">{achievement}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, techIndex) => (
                    <Badge key={techIndex} variant="secondary">
                      {tech}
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
