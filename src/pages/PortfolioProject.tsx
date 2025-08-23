import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, ExternalLink, Github, Users, Target, CheckCircle, Code, Layers, Zap, Settings, BarChart3, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import { VoiceWidget } from "@/components/VoiceWidget";

const PortfolioProject = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const technologies = ["React", "TypeScript", "FastAPI", "LangGraph", "WebRTC", "AWS", "Supabase", "Vercel", "Cloudflare"];

    const targetUsers = [
        {
            title: "Tech Recruiters",
            benefit: "To assess my skills and projects for potential roles.",
            description: "Recruiters can explore my portfolio to understand my technical capabilities, project experience, and fit for their organization's needs."
        },
        {
            title: "Software Engineers",
            benefit: "To explore my experience and gain insights into my work.",
            description: "Other developers can learn from my projects, understand my approach to problem-solving, and potentially collaborate on future projects."
        }
    ];

    const userStories = [
        {
            story: "As a user, I want to navigate through the developer's portfolio so that I can gain more insight into their experience.",
            dependency: "Foundational. The portfolio must provide clear navigation and comprehensive information about the developer's background."
        },
        {
            story: "As a user, I want an intuitive interface with clearly defined sections so that I can easily locate information about the developer.",
            dependency: "Core functionality. The UI/UX design must be intuitive and well-organized."
        },
        {
            story: "As the developer, I want to implement a voice-to-voice agent so that it can answer user questions about me in a natural and conversational way.",
            dependency: "Advanced feature. Requires AI integration and voice processing capabilities."
        },
        {
            story: "As a developer, I want to store relevant documents about myself so that the voice-to-voice agent can answer with up-to-date information.",
            dependency: "Requires document storage and retrieval system for the voice agent."
        },
        {
            story: "As a user, I want the voice-to-voice agent to provide accurate responses about the developer's projects, experience, and skills.",
            dependency: "Requires the voice agent to have access to the developer's information through RAG."
        },
        {
            story: "As a user, I want the voice-to-voice agent to explain projects, skills, and experiences in a conversational manner so that I can easily understand the developer's profile.",
            dependency: "Requires natural language processing and conversational AI capabilities."
        }
    ];

    const functionalRequirements = [
        "The voice-to-voice agent should be able to interpret and respond to queries about the developer's professional background, skills, and projects."
    ];

    const nonFunctionalRequirements = [
        "The website should load within 3 seconds on a standard broadband connection.",
        "The website should be responsive and optimized for both desktop and mobile devices."
    ];

    const kpis = [
        "Number of page visits",
        "Number of contacts who reached out to me",
        "The number of projects users were intrigued by and asked me about it"
    ];

    const techStackItems = [
        { category: "Frontend", items: ["React", "TypeScript", "Shadcn/ui", "Vite"] },
        { category: "Backend", items: ["FastAPI", "Python"] },
        { category: "AI/ML", items: ["LangGraph", "Google Gemini", "AWS Bedrock Embeddings"] },
        { category: "Voice Processing", items: ["FastRTC", "WebRTC", "Speech To Text", "Text To Speech"] },
        { category: "Storage", items: ["Supabase"] },
        { category: "Cloud", items: ["AWS", "Vercel", "Cloudflare"] }
    ];

    const systemDesignImages = [
        {
            title: "High-Level Design",
            url: "https://zznzxfoieamuxdhmbzri.supabase.co/storage/v1/object/public/projects/portfolio/portfolio-high-level-design.png",
            alt: "Portfolio High-Level Design"
        },
        {
            title: "Cloud Architecture",
            url: "https://zznzxfoieamuxdhmbzri.supabase.co/storage/v1/object/public/projects/portfolio/portfolio-cloud-architecture.png",
            alt: "Portfolio Cloud Architecture"
        },
        {
            title: "AWS Architecture",
            url: "https://zznzxfoieamuxdhmbzri.supabase.co/storage/v1/object/public/projects/portfolio/portfolio-aws-architecture.png",
            alt: "Portfolio AWS Architecture"
        },
        {
            title: "Portfolio Agent Graph",
            url: "https://zznzxfoieamuxdhmbzri.supabase.co/storage/v1/object/public/projects/portfolio/portfolio-agent-graph.png",
            alt: "Portfolio Agent Graph"
        },
        {
            title: "RAG Ingestion Flow",
            url: "https://zznzxfoieamuxdhmbzri.supabase.co/storage/v1/object/public/projects/portfolio/portfolio-rag-ingestion-flow.png",
            alt: "Portfolio RAG Ingestion Flow"
        },
        {
            title: "User RAG Flow",
            url: "https://zznzxfoieamuxdhmbzri.supabase.co/storage/v1/object/public/projects/portfolio/portfolio-user-rag-flow.png",
            alt: "Portfolio User RAG Flow"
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
                            Portfolio Website
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <div className="pt-20 pb-12">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">Portfolio Website</h1>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Interactive portfolio showcasing my projects and experience with an AI-powered voice-to-voice agent
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-6">
                            <Button variant="outline" asChild>
                                <a href="https://github.com/omargalal20/portfolio-frontend" target="_blank" rel="noopener noreferrer">
                                    <Github className="w-4 h-4 mr-2" />
                                    View Frontend Code
                                </a>
                            </Button>
                            <Button variant="outline" asChild>
                                <a href="https://github.com/omargalal20/portfolio-backend" target="_blank" rel="noopener noreferrer">
                                    <Github className="w-4 h-4 mr-2" />
                                    View Backend Code
                                </a>
                            </Button>
                            <Button variant="outline" asChild>
                                <a href="https://github.com/omargalal20/portfolio-infrastructure" target="_blank" rel="noopener noreferrer">
                                    <Github className="w-4 h-4 mr-2" />
                                    View Infrastructure Code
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
                                        My Portfolio is a web app designed to help recruiters and other software engineers view all my projects and contact me. It showcases my product-centric approach to software engineering through detailed project highlights and an interactive voice-to-voice agent.
                                    </p>
                                    <p className="text-gray-700 leading-relaxed mt-4">
                                        The portfolio features a modern, responsive design with comprehensive sections covering my experience, skills, projects, and education. The standout feature is an AI-powered voice agent that can engage in natural conversations about my background, projects, and expertise.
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
                                                Traditional portfolios are static and don't provide an interactive way for recruiters and other developers to learn about a candidate's background and projects. Most portfolios rely on text-based information which can be time-consuming to read and may not effectively showcase technical skills.
                                            </p>
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-gray-900 mb-2">Challenge:</h4>
                                            <p className="text-gray-700">
                                                Creating an engaging portfolio that stands out in a competitive market while providing comprehensive information about projects, skills, and experience in an easily digestible format. Traditional portfolios often fail to demonstrate technical capabilities beyond static content.
                                            </p>
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-gray-900 mb-2">Solution:</h4>
                                            <p className="text-gray-700">
                                                An interactive portfolio website with an AI-powered voice-to-voice agent that can engage in natural conversations about my background, projects, and skills. This provides a unique way for visitors to learn about my experience while demonstrating technical capabilities through the implementation of advanced AI features.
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
                                            src="https://zznzxfoieamuxdhmbzri.supabase.co/storage/v1/object/public/projects/portfolio/portfolio-tech-stack.png"
                                            alt="Portfolio Tech Stack Diagram"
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
                                            {/* Instance Justification for AWS Architecture */}
                                            {image.title === "AWS Architecture" && (
                                                <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-400 rounded-r-lg">
                                                    <h4 className="font-semibold text-blue-900 mb-3">Instance Selection: C5n.large Spot Instance</h4>
                                                    <div className="space-y-3 text-sm text-blue-800">
                                                        <div>
                                                            <span className="font-medium">Compute-Optimized Performance:</span>
                                                            <p className="mt-1">Dedicated 2 vCPUs @ 3.0 GHz with 5.25 GiB RAM, eliminating CPU throttling issues experienced with T3 instances during real-time voice processing.</p>
                                                        </div>
                                                        <div>
                                                            <span className="font-medium">Enhanced Networking:</span>
                                                            <p className="mt-1">100 Gbps network throughput with Elastic Network Adapter (ENA) for optimal WebRTC performance and reduced latency.</p>
                                                        </div>
                                                        <div>
                                                            <span className="font-medium">Cost Optimization:</span>
                                                            <p className="mt-1">Spot pricing provides up to 90% savings while maintaining acceptable interruption risk (~5-10% monthly) for portfolio demonstration purposes.</p>
                                                        </div>
                                                        <div>
                                                            <span className="font-medium">Region Choice (us-east-2):</span>
                                                            <p className="mt-1">Stable spot pricing averaging $0.032-0.035/hour with low interruption rates, making it ideal for demo sessions and portfolio use cases.</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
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

export default PortfolioProject;
