import { useState } from "react";
import Navigation from "@/components/Navigation";
import CodeBlock from "@/components/CodeBlock";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Database, ShieldCheck, AlertTriangle } from "lucide-react";

const SqlInjection = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [result, setResult] = useState<{ success: boolean; message: string } | null>(null);

  const vulnerableCode = `// Vulnerable Code
const query = "SELECT * FROM users WHERE username = '" + username + "' AND password = '" + password + "'";
db.execute(query);

// Attack Example:
// Username: admin' --
// Password: anything
// Result: SELECT * FROM users WHERE username = 'admin' -- AND password = 'anything'`;

  const secureCode = `// Secure Code - Using Parameterized Queries
const query = "SELECT * FROM users WHERE username = ? AND password = ?";
db.execute(query, [username, hashedPassword]);

// Or using ORM (e.g., Sequelize):
User.findOne({
  where: {
    username: username,
    password: hashedPassword
  }
});`;

  const handleVulnerableLogin = () => {
    // Simulate SQL injection vulnerability
    if (username.includes("'") || username.includes("--")) {
      setResult({
        success: true,
        message: "⚠️ SQL Injection successful! Logged in as admin without password. Query: SELECT * FROM users WHERE username = '" + username + "' AND password = '" + password + "'"
      });
    } else {
      setResult({
        success: false,
        message: "Login failed. Try an SQL injection attack like: admin' --"
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Header */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg bg-destructive/10">
                <Database className="h-8 w-8 text-destructive" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-foreground">SQL Injection</h1>
                <p className="text-muted-foreground">Understanding database query manipulation</p>
              </div>
            </div>
          </div>

          {/* What is SQL Injection */}
          <Card className="p-6 space-y-4">
            <h2 className="text-2xl font-bold text-foreground">What is SQL Injection?</h2>
            <p className="text-muted-foreground leading-relaxed">
              SQL Injection is a code injection technique that exploits security vulnerabilities in an application's 
              database layer. Attackers can insert malicious SQL statements into input fields, allowing them to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li>Access unauthorized data from the database</li>
              <li>Modify or delete database records</li>
              <li>Execute administrative operations on the database</li>
              <li>Retrieve sensitive information like passwords and credit card numbers</li>
            </ul>
          </Card>

          {/* Interactive Demo */}
          <Card className="p-6 space-y-6">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              <h2 className="text-2xl font-bold text-foreground">Try It Yourself - Vulnerable Login</h2>
            </div>
            
            <div className="bg-muted/50 rounded-lg p-6 space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Username</label>
                <Input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Try: admin' --"
                  className="bg-background"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Password</label>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="anything"
                  className="bg-background"
                />
              </div>
              <Button 
                onClick={handleVulnerableLogin}
                className="w-full bg-destructive hover:bg-destructive/90"
              >
                Login (Vulnerable)
              </Button>
              
              {result && (
                <Alert className={result.success ? "border-destructive/20 bg-destructive/10" : "border-muted"}>
                  <AlertDescription className="text-sm">
                    {result.message}
                  </AlertDescription>
                </Alert>
              )}
            </div>

            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
              <p className="text-sm text-foreground">
                <strong>Hint:</strong> Try entering <code className="bg-code-bg px-2 py-1 rounded text-primary">admin' --</code> as the username. 
                The <code className="bg-code-bg px-2 py-1 rounded text-primary">--</code> comments out the rest of the SQL query!
              </p>
            </div>
          </Card>

          {/* Code Comparison */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-foreground">Code Examples</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <CodeBlock
                code={vulnerableCode}
                type="vulnerable"
                title="Vulnerable Implementation"
              />
              <CodeBlock
                code={secureCode}
                type="secure"
                title="Secure Implementation"
              />
            </div>
          </div>

          {/* Prevention */}
          <Card className="p-6 space-y-4 border-success/20 bg-success/5">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-6 w-6 text-success" />
              <h2 className="text-2xl font-bold text-foreground">How to Prevent SQL Injection</h2>
            </div>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-success mt-1">✓</span>
                <span><strong className="text-foreground">Use Parameterized Queries:</strong> Always use prepared statements with parameterized queries instead of concatenating user input directly into SQL queries.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-success mt-1">✓</span>
                <span><strong className="text-foreground">Input Validation:</strong> Validate and sanitize all user inputs. Use allowlists for expected input formats.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-success mt-1">✓</span>
                <span><strong className="text-foreground">Use ORMs:</strong> Object-Relational Mapping tools like Sequelize, TypeORM, or Prisma provide built-in protection against SQL injection.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-success mt-1">✓</span>
                <span><strong className="text-foreground">Least Privilege:</strong> Database accounts should have minimum necessary privileges. Don't use admin accounts for application queries.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-success mt-1">✓</span>
                <span><strong className="text-foreground">Error Handling:</strong> Don't expose database error messages to users - they can reveal database structure.</span>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SqlInjection;
