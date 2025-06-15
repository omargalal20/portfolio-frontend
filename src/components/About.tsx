
import { Card, CardContent } from "@/components/ui/card";
import { Code, Settings, User } from "lucide-react";

export const About = () => {
  const highlights = [
    {
      icon: <Code className="w-6 h-6" />,
      title: "Full-Stack Development",
      description: "Building scalable microservices with modern technologies"
    },
    {
      icon: <Settings className="w-6 h-6" />,
      title: "Cloud Infrastructure",
      description: "Architecting robust CI/CD pipelines and cloud solutions"
    },
    {
      icon: <User className="w-6 h-6" />,
      title: "Healthcare Innovation",
      description: "Passionate about AI systems that improve lives"
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A passionate software engineer dedicated to building innovative solutions that make a real impact
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              As a product-centered Software Engineer, I focus on architecting scalable microservices, 
              building reusable infrastructure, and establishing streamlined CI/CD pipelines. I'm passionate 
              about leveraging technology to solve real-world problems and thrive on contributing to 
              high-impact, innovative products.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              My journey in healthcare technology began with my Bachelor's thesis, where I researched and 
              engineered a real-time heart arrhythmia detection system. This project sparked my dedication 
              to building AI systems that improve lives, particularly in the healthcare domain.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              From ideation to deployment, I bring a comprehensive approach, ensuring seamless coordination 
              with cross-functional teams and fostering robust relationships that drive successful collaboration.
            </p>
          </div>

          <div className="space-y-6">
            {highlights.map((highlight, index) => (
              <Card key={index} className="border-l-4 border-l-primary hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="text-primary mt-1">
                      {highlight.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {highlight.title}
                      </h3>
                      <p className="text-gray-600">
                        {highlight.description}
                      </p>
                    </div>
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
