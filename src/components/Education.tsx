
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Book, ExternalLink } from "lucide-react";

export const Education = () => {
  const education = [
    // {
    //   institution: "California State University, Long Beach",
    //   degree: "Master of Science in Computer Science",
    //   period: "Part-time, Expected July 2027",
    //   type: "Graduate Degree"
    // },
    {
      institution: "German University in Cairo",
      degree: "Bachelor of Science in Computer Science and Engineering",
      period: "Sept. 2018 - July 2023",
      type: "Undergraduate Degree",
      thesis: "Implemented and compared Machine Learning and Deep Learning models to detect heart arrhythmia from a wearable sensor in real-time, achieving 90% accuracy."
    },
    {
      institution: "University of California, Irvine",
      degree: "Visiting Scholar, Research Exchange",
      period: "March 2022 - June 2022",
      type: "Research Exchange"
    },
    {
      institution: "German International University in Berlin",
      degree: "Semester Abroad",
      period: "Sept. 2019 - Jan. 2020",
      type: "Study Abroad"
    }
  ];

  const certifications = [
    {
      name: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      link: "https://www.credly.com/badges/8a46943c-a18e-47b4-b16b-73225d058051"
    },
    {
      name: "Machine Learning Specialization",
      issuer: "Deeplearning.AI",
      link: "https://coursera.org/share/ded9e63686e948fe80ad5c042f511231"
    },
    {
      name: "LangChain - Develop LLM powered applications",
      issuer: "LangChain",
      link: "https://www.udemy.com/certificate/UC-1f1fbde5-5aec-4dbe-ad05-365848f0f2ef/"
    }
  ];

  return (
    <section id="education" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Education & Certifications</h2>
          <p className="text-xl text-gray-600">
            Continuous learning and academic excellence in computer science
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Education</h3>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="flex items-start space-x-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Book className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg text-gray-900">
                          {edu.degree}
                        </CardTitle>
                        <p className="text-primary font-medium">
                          {edu.institution}
                        </p>
                        <p className="text-sm text-gray-500">
                          {edu.period}
                        </p>
                        <Badge variant="outline" className="mt-2">
                          {edu.type}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  {edu.thesis && (
                    <CardContent>
                      <p className="text-sm text-gray-700">
                        <strong>Thesis:</strong> {edu.thesis}
                      </p>
                    </CardContent>
                  )}
                </Card>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Certifications</h3>
            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 mb-2">
                          {cert.name}
                        </h4>
                        <p className="text-gray-600">
                          {cert.issuer}
                        </p>
                      </div>
                      <Button variant="outline" size="sm" asChild>
                        <a href={cert.link} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          View
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
