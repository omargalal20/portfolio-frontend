
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, ArrowRight, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { ProjectImageCarousel } from "./ProjectImageCarousel";

interface Project {
  title: string;
  description: string;
  type: string;
  technologies: string[];
  highlights: string[];
  demo: string;
  github?: string;
  githubLinks?: { label: string; url: string }[];
  url?: string;
  learnMoreUrl?: string;
  learnMoreRoute?: string;
  images?: string[];
}

export const Projects = () => {
  const projects: Project[] = [
    {
      title: "Heart Arrhythmia Detection System",
      description: "Real-time heart arrhythmia detection from wearable ECG sensors using deep learning and signal processing, achieving 90% accuracy.",
      type: "Bachelor Thesis Project",
      technologies: ["Python", "Deep Learning", "Signal Processing", "Machine Learning", "Keras", "Wearable Sensors"],
      highlights: [
        "90% accuracy in real-time detection",
        "Single-lead ECG signal processing",
        "Wearable device integration",
        "Deep learning model optimization"
      ],
      demo: "#",
      learnMoreUrl: "https://drive.google.com/file/d/1lH2KUjMgCjt7rSZhMeeww99G7Oj2qEy2/view?usp=drive_link"
    },
    {
      title: "Medquery",
      description: "Healthcare-focused Q&A system providing real-time medical insights to healthcare professionals using advanced AI and FHIR standards.",
      type: "Featured Project",
      technologies: ["React", "FastAPI", "LangChain", "LangGraph", "FHIR", "Gemini", "GCP", "Terraform"],
      highlights: [
        "Real-time medical insights",
        "FHIR standard integration",
        "Event Based WebSockets",
        "Patient-specific recommendations"
      ],
      github: "https://github.com/omargalal20/medical-assistant-chatbot",
      demo: "#",
      // url: "https://medquery-medical-qa-assistant-bsbdkv5n5a-uw.a.run.app/", // Commented out Visit App
      learnMoreRoute: "/projects/medquery",
      images: [
        "https://zznzxfoieamuxdhmbzri.supabase.co/storage/v1/object/public/projects/medquery/demo/login.png",
        "https://zznzxfoieamuxdhmbzri.supabase.co/storage/v1/object/public/projects/medquery/demo/home_page.png",
        "https://zznzxfoieamuxdhmbzri.supabase.co/storage/v1/object/public/projects/medquery/demo/general_medical_qa_chat.png",
        "https://zznzxfoieamuxdhmbzri.supabase.co/storage/v1/object/public/projects/medquery/demo/patient_medical_qa_chat.png",
        "https://zznzxfoieamuxdhmbzri.supabase.co/storage/v1/object/public/projects/medquery/demo/patient_management.png",
        "https://zznzxfoieamuxdhmbzri.supabase.co/storage/v1/object/public/projects/medquery/demo/patient_page.png"
      ]
    },
    {
      title: "Portfolio Website",
      description: "Interactive portfolio showcasing my projects and experience with an AI-powered voice-to-voice agent for natural conversations about my background and work.",
      type: "Featured Project",
      technologies: ["React", "TypeScript", "FastRTC", "FastAPI", "LangGraph", "WebRTC", "AWS", "PostgreSQL", "Cloudflare"],
      highlights: [
        "AI-powered voice-to-voice agent",
        "Interactive project showcase",
        "Real-time WebRTC voice conversations",
        "Cloudflare Networking"
      ],
      githubLinks: [
        { label: "View Frontend Code", url: "https://github.com/omargalal20/portfolio-frontend" },
        { label: "View Backend Code", url: "https://github.com/omargalal20/portfolio-backend" },
        { label: "View Infrastructure Code", url: "https://github.com/omargalal20/portfolio-infrastructure" }
      ],
      demo: "#",
      learnMoreRoute: "/projects/portfolio"
    },
    {
      title: "Supply Chain Data Pipeline",
      description: "Transformation pipeline converting tabular supply chain data to graph representations for advanced analytics and route optimization.",
      type: "Research Project",
      technologies: ["Python", "Neo4j", "Graph Algorithms", "Data Pipeline", "ETL"],
      highlights: [
        "Tabular to graph data transformation",
        "Route optimization algorithms",
        "Scalable data processing",
        "Neo4j graph database integration"
      ],
      github: "https://github.com/omargalal20/Supply-Chain-Data-Analysis",
      demo: "#"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
          <p className="text-xl text-gray-600">
            Innovative solutions combining AI, healthcare, and scalable engineering
          </p>
        </div>

        <div className="space-y-8">
          {/* First row - Featured Medquery project */}
          {projects.filter(project => project.title === "Medquery").map((project, index) => (
            <Card key={index} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Badge variant="outline" className="text-xs">
                    {project.type}
                  </Badge>
                </div>
                <CardTitle className="text-2xl text-gray-900 mb-3">
                  {project.title}
                </CardTitle>

                {project.images && (
                  <div className="mb-4">
                    <ProjectImageCarousel
                      images={project.images}
                      projectTitle={project.title}
                    />
                  </div>
                )}

                <p className="text-gray-600 leading-relaxed mb-4">
                  {project.description}
                </p>

                <div className="grid lg:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Key Highlights:</h4>
                      <ul className="space-y-1">
                        {project.highlights.map((highlight, highlightIndex) => (
                          <li key={highlightIndex} className="flex items-start">
                            <span className="text-primary mr-2 mt-0.5">•</span>
                            <span className="text-gray-700">{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {project.technologies.map((tech, techIndex) => (
                        <Badge key={techIndex} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-4 lg:pt-0">
                    {project.github && (
                      <Button variant="outline" size="sm" asChild>
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4 mr-2" />
                          Code
                        </a>
                      </Button>
                    )}
                    {project.githubLinks && project.githubLinks.map((link, linkIndex) => (
                      <Button key={linkIndex} variant="outline" size="sm" asChild>
                        <a href={link.url} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4 mr-2" />
                          {link.label}
                        </a>
                      </Button>
                    ))}
                    {project.url && (
                      <Button size="sm" asChild>
                        <a href={project.url} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Visit App
                        </a>
                      </Button>
                    )}
                    {project.learnMoreRoute ? (
                      <Button variant="outline" size="sm" asChild>
                        <Link to={project.learnMoreRoute}>
                          <ArrowRight className="w-4 h-4 mr-2" />
                          Learn More
                        </Link>
                      </Button>
                    ) : project.learnMoreUrl ? (
                      <Button variant="outline" size="sm" asChild>
                        <a href={project.learnMoreUrl} target="_blank" rel="noopener noreferrer">
                          <ArrowRight className="w-4 h-4 mr-2" />
                          {project.type === "Bachelor Thesis Project" ? "View Thesis" : "Learn More"}
                        </a>
                      </Button>
                    ) : null}
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))}

          {/* Second row - Other projects */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projects.filter(project => project.title !== "Medquery").map((project, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col h-full">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="outline" className="text-xs">
                      {project.type}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl text-gray-900 mb-2">
                    {project.title}
                  </CardTitle>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {project.description}
                  </p>
                  {project.images && (
                    <ProjectImageCarousel
                      images={project.images}
                      projectTitle={project.title}
                    />
                  )}
                </CardHeader>
                <CardContent className="flex flex-col h-full">
                  <div className="flex-1 space-y-4">
                    <div>
                      <h4 className="font-semibold text-sm text-gray-900 mb-2">Key Highlights:</h4>
                      <ul className="space-y-1">
                        {project.highlights.map((highlight, highlightIndex) => (
                          <li key={highlightIndex} className="flex items-start text-sm">
                            <span className="text-primary mr-2 mt-0.5">•</span>
                            <span className="text-gray-700">{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {project.technologies.map((tech, techIndex) => (
                        <Badge key={techIndex} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-4 mt-auto">
                    {project.github && (
                      <Button variant="outline" size="sm" asChild>
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4 mr-2" />
                          Code
                        </a>
                      </Button>
                    )}
                    {project.githubLinks && project.githubLinks.map((link, linkIndex) => (
                      <Button key={linkIndex} variant="outline" size="sm" asChild>
                        <a href={link.url} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4 mr-2" />
                          {link.label}
                        </a>
                      </Button>
                    ))}
                    {project.url && (
                      <Button size="sm" asChild>
                        <a href={project.url} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Visit App
                        </a>
                      </Button>
                    )}
                    {project.learnMoreRoute ? (
                      <Button variant="outline" size="sm" asChild>
                        <Link to={project.learnMoreRoute}>
                          <ArrowRight className="w-4 h-4 mr-2" />
                          Learn More
                        </Link>
                      </Button>
                    ) : project.learnMoreUrl ? (
                      <Button variant="outline" size="sm" asChild>
                        <a href={project.learnMoreUrl} target="_blank" rel="noopener noreferrer">
                          <ArrowRight className="w-4 h-4 mr-2" />
                          {project.type === "Bachelor Thesis Project" ? "View Thesis" : "Learn More"}
                        </a>
                      </Button>
                    ) : null}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
