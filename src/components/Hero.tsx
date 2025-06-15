
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 bg-gradient-to-br from-blue-50 to-teal-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
            Omar Elhanafy
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-4">
            Product-Centered Software Engineer
          </p>
          <p className="text-lg text-gray-500 mb-8 max-w-3xl mx-auto">
            Architecting scalable microservices, building reusable infrastructure, and leveraging AI to solve real-world problems in healthcare and beyond.
          </p>
          
          <div className="flex justify-center space-x-4 mb-12">
            <Button asChild className="bg-primary hover:bg-primary/90">
              <a href="#contact">Get In Touch</a>
            </Button>
            <Button variant="outline" asChild>
              <a href="#projects">View Projects</a>
            </Button>
          </div>

          <div className="flex justify-center space-x-6 mb-12">
            <a 
              href="https://github.com/omargalal20" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-primary transition-colors duration-200"
            >
              <Github size={24} />
            </a>
            <a 
              href="https://linkedin.com/in/omar-elhanafy-9a9257211" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-primary transition-colors duration-200"
            >
              <Linkedin size={24} />
            </a>
            <a 
              href="mailto:oelhanafy12@gmail.com"
              className="text-gray-600 hover:text-primary transition-colors duration-200"
            >
              <Mail size={24} />
            </a>
          </div>

          <div className="animate-bounce">
            <a href="#about" className="text-gray-400 hover:text-primary transition-colors duration-200">
              <ArrowDown size={32} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
