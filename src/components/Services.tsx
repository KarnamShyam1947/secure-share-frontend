import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import securityIcon from "@/assets/security-icon.jpg";
import blockchainIcon from "@/assets/blockchain-icon.jpg";
import p2pIcon from "@/assets/p2p-icon.jpg";

const Services = () => {
  const services = [
    {
      icon: securityIcon,
      title: "Secure File Transfer",
      description: "End-to-end encrypted file sharing with military-grade security protocols. Your files are protected from sender to receiver.",
      features: ["AES-256 Encryption", "Zero-Knowledge Architecture", "Secure Key Exchange", "Perfect Forward Secrecy"]
    },
    {
      icon: p2pIcon,
      title: "Peer-to-Peer Connection",
      description: "Direct connections between devices eliminate server dependencies and maximize transfer speeds.",
      features: ["WebRTC Technology", "NAT Traversal", "Direct Connection", "Minimal Latency"]
    },
    {
      icon: blockchainIcon,
      title: "Blockchain Auditing",
      description: "Immutable transaction records provide complete transparency and verifiable sharing history.",
      features: ["Immutable Records", "Transparent History", "Smart Contracts", "Decentralized Ledger"]
    }
  ];

  return (
    <section id="services" className="py-24 bg-gradient-hero">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Our <span className="bg-gradient-primary bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience the future of file sharing with our comprehensive suite of security-first services
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="p-8 bg-card/50 border-border/50 hover:shadow-glow transition-all duration-500 hover:-translate-y-2 group">
              <div className="text-center mb-6">
                <div className="w-20 h-20 mx-auto mb-4 rounded-2xl overflow-hidden shadow-glow">
                  <img 
                    src={service.icon} 
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-6">{service.description}</p>
              </div>
              
              <ul className="space-y-3 mb-8">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center space-x-3">
                    <div className="w-5 h-5 bg-success rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-success-foreground text-xs">✓</span>
                    </div>
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Button className="w-full bg-gradient-primary text-primary-foreground hover:opacity-90">
                Learn More
              </Button>
            </Card>
          ))}
        </div>

        <div className="mt-20 text-center">
          <Card className="p-12 bg-gradient-secondary border-border/50 max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold mb-4">Ready to Get Started?</h3>
            <p className="text-xl text-muted-foreground mb-8">
              Join thousands of users who trust SecureShare for their file sharing needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-primary">
                Start Free Trial
              </Button>
              <Button size="lg" variant="outline">
                View Pricing
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Services;