import { Card } from "@/components/ui/card";
import { Github, Linkedin, Twitter } from "lucide-react";

const Team = () => {
  const teamMembers = [
    {
      name: "Alex Chen",
      role: "Co-Founder & CEO",
      bio: "Former security engineer at major tech companies with 10+ years in cryptography and P2P systems.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
      social: {
        github: "#",
        linkedin: "#",
        twitter: "#"
      }
    },
    {
      name: "Sarah Rodriguez",
      role: "CTO & Co-Founder",
      bio: "Blockchain architect and full-stack developer passionate about decentralized technologies.",
      image: "https://images.unsplash.com/photo-1494790108755-2616c9c9c5e4?w=400&h=400&fit=crop&crop=face",
      social: {
        github: "#",
        linkedin: "#",
        twitter: "#"
      }
    },
    {
      name: "Marcus Thompson",
      role: "Lead Developer",
      bio: "WebRTC specialist and cybersecurity expert focused on building secure, scalable systems.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
      social: {
        github: "#",
        linkedin: "#",
        twitter: "#"
      }
    },
    {
      name: "Elena Petrov",
      role: "Security Advisor",
      bio: "Former NSA cryptanalyst and ethical hacker specializing in secure communications protocols.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
      social: {
        github: "#",
        linkedin: "#",
        twitter: "#"
      }
    }
  ];

  return (
    <section id="team" className="py-24 bg-gradient-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Meet Our <span className="bg-gradient-primary bg-clip-text text-transparent">Team</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Security experts, blockchain architects, and privacy advocates working together 
            to revolutionize how the world shares files
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <Card key={index} className="p-6 text-center bg-card/50 border-border/50 hover:shadow-glow transition-all duration-300 hover:-translate-y-2 group">
              <div className="relative mb-6">
                <div className="w-32 h-32 mx-auto rounded-full overflow-hidden shadow-glow">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-20 rounded-full transition-opacity duration-300" />
              </div>
              
              <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
              <p className="text-primary font-medium mb-3">{member.role}</p>
              <p className="text-muted-foreground text-sm mb-6">{member.bio}</p>
              
              <div className="flex justify-center space-x-4">
                <a 
                  href={member.social.github} 
                  className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a 
                  href={member.social.linkedin} 
                  className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a 
                  href={member.social.twitter} 
                  className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-20 text-center">
          <Card className="p-12 bg-gradient-hero border-border/50 max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold mb-4">Join Our Mission</h3>
            <p className="text-xl text-muted-foreground mb-8">
              We're always looking for talented individuals who share our passion for privacy, 
              security, and decentralized technologies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:careers@secureshare.dev">
                <button className="px-8 py-3 bg-gradient-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity shadow-primary">
                  View Open Positions
                </button>
              </a>
              <a href="https://github.com/secureshare" target="_blank" rel="noopener noreferrer">
                <button className="px-8 py-3 border border-border rounded-lg hover:bg-secondary transition-colors">
                  <Github className="w-5 h-5 inline mr-2" />
                  View Source Code
                </button>
              </a>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Team;