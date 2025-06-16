import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, ExternalLink, Github, Users, Target, CheckCircle, Code, Layers, Zap, Settings, BarChart3, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import { VoiceWidget } from "@/components/VoiceWidget";

const MedqueryProject = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const technologies = ["React", "FastAPI", "LangChain", "LangGraph", "FHIR", "Gemini", "GCP", "Terraform", "PostgreSQL"];
  
  const targetUsers = [
    {
      title: "Doctors/Physicians",
      benefit: "Access to real-time, patient-specific, evidence-based information at the point of care.",
      description: "Helps doctors make informed decisions quickly, improve clinical outcomes, and reduce decision-making time by providing tailored guidance based on the patient's history and condition."
    },
    {
      title: "Healthcare Providers (Nurses, Physician Assistants, etc.)",
      benefit: "The ability to query medical data and receive relevant information on patient care.",
      description: "Nurses and physician assistants can quickly look up medical information, such as medication information, dosages, and best practices, to support their tasks in patient care."
    }
  ];

  const userStories = [
    {
      story: "As a doctor, I want the system to provide clear, concise answers in an easy-to-navigate format so that I can use it efficiently during patient care.",
      dependency: "Foundational. The system must provide clear answers and a user-friendly interface as the core of its functionality."
    },
    {
      story: "As a doctor, I want to ask medical questions so that I can get summarized and evidence-based responses.",
      dependency: "The ability to query the system with general questions is a basic functionality and does not depend on patient-specific data."
    },
    {
      story: "As a doctor, I want to view and choose patient information so that the system can tailor responses to individual patients.",
      dependency: "Viewing patient data is essential before building features tailored to individual patients."
    },
    {
      story: "As a doctor, I want to ask questions tailored to individual patient data to get a clear perspective on how to plan the best treatment for them.",
      dependency: "Requires the capability to view patient data and generate tailored responses."
    },
    {
      story: "As a doctor, I want to get the latest treatments and research related to a patient's condition so that I can make informed decisions based on current medical advancements.",
      dependency: "Builds upon the ability to provide patient-specific answers and integrates additional functionality for research and evidence."
    },
    {
      story: "As a doctor, I want to view citations and references for the information provided so that I can validate its reliability.",
      dependency: "Requires that answers are already being generated, as citations are supplementary to the responses provided."
    }
  ];

  const functionalRequirements = [
    "The system provides clear, concise answers in an easy-to-navigate format.",
    "The system should fetch patient data securely.",
    "The system should fetch up-to-date medical information and guidelines from trusted sources such as PubMed."
  ];

  const nonFunctionalRequirements = [
    "The system should be able to respond with an answer in a short amount of time.",
    "The system must handle concurrent users without performance degradation.",
    "The system must ensure data encryption in transit and at rest.",
    "The system must comply with HIPAA/GDPR regulations.",
    "User-friendly design adhering to standard usability principles for healthcare applications."
  ];

  const kpis = [
    "Number of accurate evidence-based responses.",
    "Number of relevant, accurate papers retrieved for the patient.",
    "Number of medical responses utilized by doctors in treatment plans.",
    "Average retrieval time of evidence-based responses (target < 2 seconds).",
    "User satisfaction score from feedback surveys.",
    "Clarified Metric: Average number of evidence-based responses retrieved per query."
  ];

  const techStackItems = [
    { category: "Programming Languages", items: ["TypeScript", "Python"] },
    { category: "Frontend Framework", items: ["React + Vite + Shadcn"] },
    { category: "Backend Framework", items: ["FastAPI + UV"] },
    { category: "LLM Orchestration Tool", items: ["LangChain"] },
    { category: "AI Agent Frameworks", items: ["LangGraph"] },
    { category: "AI Model", items: ["Google Gemini 2.0"] },
    { category: "Database", items: ["Postgres Database", "FHIR Server Database"] },
    { category: "Cloud", items: ["Google Cloud Platform (GCP)"] },
    { category: "Data Source", items: ["PubMed"] }
  ];

  const systemDesignImages = [
    {
      title: "High-Level Design",
      url: "https://zznzxfoieamuxdhmbzri.supabase.co/storage/v1/object/public/projects/medquery/medical-qa-high-level-architecture.png",
      alt: "Medical QA High-Level Architecture"
    },
    {
      title: "General Medical QA Flow",
      url: "https://zznzxfoieamuxdhmbzri.supabase.co/storage/v1/object/public/projects/medquery/general-medical-qa-flow-architecture.png",
      alt: "General Medical QA Flow Architecture"
    },
    {
      title: "Patient Medical QA Flow",
      url: "https://zznzxfoieamuxdhmbzri.supabase.co/storage/v1/object/public/projects/medquery/patient-medical-qa-flow-architecture.png",
      alt: "Patient Medical QA Flow Architecture"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Bar */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-sm border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Button variant="ghost" asChild>
              <Link to="/" className="flex items-center">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Portfolio
              </Link>
            </Button>
            <div className="text-xl font-bold text-primary">
              Medquery
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-20 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Medquery</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Healthcare-focused Q&A system providing real-time medical insights to healthcare professionals
            </p>
            <div className="flex justify-center gap-4 mt-6">
              <Button asChild>
                <a href="https://medical-qa-assistant-dev-frontend-355605955113.us-west1.run.app/" target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Visit Live App
                </a>
              </Button>
              <Button variant="outline" asChild>
                <a href="https://github.com/omargalal20/medical-assistant-chatbot" target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4 mr-2" />
                  View Code
                </a>
              </Button>
            </div>
          </div>

          {/* Technologies */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Target className="w-5 h-5 mr-2" />
                Technologies Used
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {technologies.map((tech, index) => (
                  <Badge key={index} variant="secondary">
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Tabbed Content */}
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview" className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="tech-stack" className="flex items-center gap-2">
                <Code className="w-4 h-4" />
                Tech Stack
              </TabsTrigger>
              <TabsTrigger value="system-design" className="flex items-center gap-2">
                <Layers className="w-4 h-4" />
                System Design
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-8 mt-8">
              {/* Introduction */}
              <Card>
                <CardHeader>
                  <CardTitle>Introduction</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-gray max-w-none">
                  <p className="text-gray-700 leading-relaxed">
                    Medquery is designed to help healthcare professionals access accurate, up-to-date medical information quickly and efficiently. By integrating patient data, an FHIR server, and trusted medical databases like PubMed, the system provides real-time answers to medical queries.
                  </p>
                  <p className="text-gray-700 leading-relaxed mt-4">
                    Doctors, nurses, and physician assistants can use the system to receive patient-specific, evidence-based guidance that supports informed decision-making. This tool streamlines workflows, reduces delays, and ensures better care by delivering the right information at the right time.
                  </p>
                </CardContent>
              </Card>

              {/* Problem Statement */}
              <Card>
                <CardHeader>
                  <CardTitle>Problem Statement</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Fact:</h4>
                      <p className="text-gray-700">
                        Medical professionals often require accurate, up-to-date medical information to make informed decisions during patient care. Traditional methods like searching through textbooks, online databases, or looking through all of the patient's medical history are time-consuming and disrupt clinical workflows.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Challenge:</h4>
                      <p className="text-gray-700">
                        Accessing relevant, accurate, and patient-specific information quickly is difficult. Physicians need a way to query medical data efficiently and receive answers that are directly applicable to individual patient histories and their current medical status. The lack of real-time, integrated information can lead to delays in clinical decision-making and may affect patient outcomes.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Solution:</h4>
                      <p className="text-gray-700">
                        A system that integrates patient medical history and public medical databases, such as PubMed, to provide real-time Clinical Decision Support, allowing healthcare providers to query medical information and receive evidence-based, patient-specific responses. The system would help doctors make informed decisions by delivering tailored answers based on the patient's history, condition, and treatment plan, ensuring optimal care decisions and reducing unnecessary delays.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Target Users */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Users className="w-5 h-5 mr-2" />
                    Target Users
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {targetUsers.map((user, index) => (
                      <div key={index} className="border-l-4 border-primary pl-4">
                        <h4 className="font-semibold text-gray-900 mb-2">{user.title}</h4>
                        <p className="text-sm text-primary font-medium mb-2">Primary Benefit:</p>
                        <p className="text-gray-700 mb-3">{user.benefit}</p>
                        <p className="text-sm text-primary font-medium mb-2">How They Benefit:</p>
                        <p className="text-gray-700">{user.description}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* User Stories */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CheckCircle className="w-5 h-5 mr-2" />
                    User Stories
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {userStories.map((item, index) => (
                      <div key={index} className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-gray-900 font-medium mb-3">{item.story}</p>
                        <div className="text-sm">
                          <span className="text-primary font-medium">Dependency: </span>
                          <span className="text-gray-600">{item.dependency}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Functional Requirements */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Settings className="w-5 h-5 mr-2" />
                    Functional Requirements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {functionalRequirements.map((requirement, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-primary mr-3 mt-0.5">•</span>
                        <span className="text-gray-700">{requirement}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Non-Functional Requirements */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Shield className="w-5 h-5 mr-2" />
                    Non-Functional Requirements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {nonFunctionalRequirements.map((requirement, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-primary mr-3 mt-0.5">•</span>
                        <span className="text-gray-700">{requirement}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* KPIs/Metrics */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="w-5 h-5 mr-2" />
                    KPIs/Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {kpis.map((kpi, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-primary mr-3 mt-0.5">•</span>
                        <span className="text-gray-700">{kpi}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="tech-stack" className="space-y-8 mt-8">
              {/* Tech Stack Diagram */}
              <Card>
                <CardHeader>
                  <CardTitle>Tech Stack Diagram</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-center">
                    <img 
                      src="https://zznzxfoieamuxdhmbzri.supabase.co/storage/v1/object/public/projects/medquery/medical-qa-chatbot-tech-stack.png"
                      alt="Medical QA Tech Stack"
                      className="max-w-full h-auto rounded-lg shadow-lg"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Tech Stack Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Code className="w-5 h-5 mr-2" />
                    Technology Stack
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {techStackItems.map((item, index) => (
                      <div key={index} className="border-l-4 border-primary pl-4">
                        <h4 className="font-semibold text-gray-900 mb-2">{item.category}</h4>
                        <div className="space-y-1">
                          {item.items.map((tech, techIndex) => (
                            <p key={techIndex} className="text-gray-700 text-sm">{tech}</p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="system-design" className="space-y-8 mt-8">
              {/* Cloud Architecture Diagram */}
              <Card>
                <CardHeader>
                  <CardTitle>Cloud Architecture (3 Tier)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <p className="text-gray-700">
                      This is based on the 3-tier architecture, a software application architecture separating an application into three layers, each with its specific function.
                    </p>
                  </div>
                  <div className="flex justify-center mt-6">
                    <img 
                      src="https://zznzxfoieamuxdhmbzri.supabase.co/storage/v1/object/public/projects/medquery/medical-qa-assistant-development%20-architecture.png"
                      alt="Medical QA Cloud Architecture"
                      className="max-w-full h-auto rounded-lg shadow-lg"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Architecture Diagrams */}
              <div className="grid grid-cols-1 gap-8">
                {systemDesignImages.map((image, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle className="text-lg">{image.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex justify-center">
                        <img 
                          src={image.url}
                          alt={image.alt}
                          className="max-w-full h-auto rounded-lg shadow-lg"
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Voice Widget */}
      <VoiceWidget />
    </div>
  );
};

export default MedqueryProject;
