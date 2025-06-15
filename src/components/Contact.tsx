
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Github } from "lucide-react";

export const Contact = () => {
  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      label: "Email",
      value: "oelhanafy12@gmail.com",
      href: "mailto:oelhanafy12@gmail.com"
    },
    {
      icon: <Linkedin className="w-6 h-6" />,
      label: "LinkedIn",
      value: "omar-elhanafy-9a9257211",
      href: "https://linkedin.com/in/omar-elhanafy-9a9257211"
    },
    {
      icon: <Github className="w-6 h-6" />,
      label: "GitHub",
      value: "omargalal20",
      href: "https://github.com/omargalal20"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Let's Connect</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            I'm always interested in discussing new opportunities, innovative projects, 
            and collaborations in software engineering and AI.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {contactInfo.map((contact, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="text-center">
                  <div className="mx-auto p-3 bg-primary/10 rounded-full w-fit">
                    <div className="text-primary">
                      {contact.icon}
                    </div>
                  </div>
                  <CardTitle className="text-lg text-gray-900">
                    {contact.label}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <Button variant="outline" asChild className="w-full">
                    <a 
                      href={contact.href} 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      {contact.value}
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Card className="bg-primary text-white">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4">
                  Ready to Build Something Amazing?
                </h3>
                <p className="text-lg mb-6 opacity-90">
                  Let's discuss how we can work together to create innovative solutions 
                  that make a real impact.
                </p>
                <Button 
                  variant="secondary" 
                  size="lg" 
                  asChild
                >
                  <a href="mailto:oelhanafy12@gmail.com">
                    <Mail className="w-5 h-5 mr-2" />
                    Start a Conversation
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12 text-gray-500">
            <p>
              Located in Lake Forest, California, United States • US Citizen
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
