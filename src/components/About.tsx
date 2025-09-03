import { Card } from "@/components/ui/card";
import { Shield, Users, Zap, Lock } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Shield,
      title: "Military-Grade Security",
      description: "End-to-end encryption ensures your files are protected throughout the entire transfer process."
    },
    {
      icon: Zap,
      title: "Lightning Fast Transfers",
      description: "Direct peer-to-peer connections eliminate server bottlenecks for maximum speed."
    },
    {
      icon: Users,
      title: "Decentralized Network",
      description: "No central servers means no single point of failure and complete user autonomy."
    },
    {
      icon: Lock,
      title: "Blockchain Auditing",
      description: "Immutable transaction records provide transparent and verifiable sharing history."
    }
  ];

  return (
    <section id="about" className="py-24 bg-gradient-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Revolutionizing File Sharing
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Built on cutting-edge technology, SecureShare eliminates the need for centralized servers 
            while providing unprecedented security and transparency through blockchain integration.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="p-6 text-center bg-card/50 border-border/50 hover:shadow-card-custom transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 shadow-glow">
                <feature.icon className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>

        <div className="mt-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold mb-6">
              Why Choose <span className="bg-gradient-primary bg-clip-text text-transparent">SecureShare</span>?
            </h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-success rounded-full flex items-center justify-center mt-0.5">
                  <span className="text-success-foreground text-sm">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold">No File Size Limits</h4>
                  <p className="text-muted-foreground">Transfer files of any size without restrictions</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-success rounded-full flex items-center justify-center mt-0.5">
                  <span className="text-success-foreground text-sm">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold">Complete Privacy</h4>
                  <p className="text-muted-foreground">Your files never touch our servers</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-success rounded-full flex items-center justify-center mt-0.5">
                  <span className="text-success-foreground text-sm">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold">Transparent History</h4>
                  <p className="text-muted-foreground">Blockchain audit trail for all transfers</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-success rounded-full flex items-center justify-center mt-0.5">
                  <span className="text-success-foreground text-sm">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold">Global Accessibility</h4>
                  <p className="text-muted-foreground">Works anywhere, anytime, no regional restrictions</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-primary opacity-20 rounded-3xl blur-3xl"></div>
            <Card className="relative p-8 bg-card/80 backdrop-blur-sm">
              <div className="text-center">
                <div className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
                  99.9%
                </div>
                <p className="text-muted-foreground mb-4">Uptime Guarantee</p>
                <div className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
                  256-bit
                </div>
                <p className="text-muted-foreground mb-4">AES Encryption</p>
                <div className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
                  0s
                </div>
                <p className="text-muted-foreground">Server Storage Time</p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;