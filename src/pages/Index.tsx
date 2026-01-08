import { useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import SecurityCard from "@/components/SecurityCard";
import { Database, Code2, MousePointerClick, Shield, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="flex justify-center mb-6">
            <div className="p-4 rounded-full bg-primary/10 border border-primary/20">
              <Shield className="h-16 w-16 text-primary" />
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground">
            Web Security{" "}
            <span className="text-primary">Demonstration</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Learn about common web vulnerabilities through interactive demonstrations. 
            Understand how attacks work and how to prevent them.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Button 
              size="lg" 
              onClick={() => navigate("/sql-injection")}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Start Learning
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-primary/20 hover:bg-primary/10"
            >
              View Documentation
            </Button>
          </div>
        </div>
      </section>

      {/* Vulnerability Cards */}
      <section className="container mx-auto px-4 pb-20">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Security Vulnerabilities</h2>
            <p className="text-muted-foreground">
              Click on any card to explore interactive demonstrations
            </p>
          </div>
          
          <div className="grid gap-6">
            <SecurityCard
              title="SQL Injection"
              description="Learn how attackers can manipulate database queries to access unauthorized data, modify records, or even delete entire databases through unsanitized input fields."
              icon={Database}
              severity="high"
              onClick={() => navigate("/sql-injection")}
            />
            
            <SecurityCard
              title="Cross-Site Scripting (XSS) - Reflected"
              description="Discover how malicious scripts can be injected into web pages viewed by other users, potentially stealing cookies, session tokens, or other sensitive information."
              icon={Code2}
              severity="high"
              onClick={() => navigate("/xss")}
            />
            
            <SecurityCard
              title="Command Injection"
              description="Explore how attackers can execute arbitrary operating system commands on a server by injecting malicious input into system calls, gaining full control."
              icon={Terminal}
              severity="high"
              onClick={() => navigate("/command-injection")}
            />
            
            <SecurityCard
              title="Cross-Site Request Forgery (CSRF)"
              description="Learn how attackers trick authenticated users into performing unwanted actions by exploiting trust in user credentials and session management."
              icon={Shield}
              severity="high"
              onClick={() => navigate("/csrf")}
            />
            
            <SecurityCard
              title="Clickjacking"
              description="Understand how attackers use transparent layers to trick users into clicking on something different from what they perceive, potentially leading to unintended actions."
              icon={MousePointerClick}
              severity="medium"
              onClick={() => navigate("/clickjacking")}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
