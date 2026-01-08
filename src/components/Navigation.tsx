import { NavLink } from "@/components/NavLink";
import { Shield, Database, Code2, MousePointerClick } from "lucide-react";

const Navigation = () => {
  return (
    <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <NavLink to="/" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors">
            <Shield className="h-6 w-6" />
            <span className="font-bold text-xl">WebSec Demo</span>
          </NavLink>
          
          <div className="flex items-center gap-6">
            <NavLink 
              to="/sql-injection" 
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              activeClassName="text-primary"
            >
              <Database className="h-4 w-4" />
              <span className="hidden sm:inline">SQL Injection</span>
            </NavLink>
            <NavLink 
              to="/xss" 
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              activeClassName="text-primary"
            >
              <Code2 className="h-4 w-4" />
              <span className="hidden sm:inline">XSS</span>
            </NavLink>
            <NavLink 
              to="/clickjacking" 
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              activeClassName="text-primary"
            >
              <MousePointerClick className="h-4 w-4" />
              <span className="hidden sm:inline">Clickjacking</span>
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
