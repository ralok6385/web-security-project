import { useState } from "react";
import Navigation from "@/components/Navigation";
import CodeBlock from "@/components/CodeBlock";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Code2, ShieldCheck, AlertTriangle } from "lucide-react";
import { toast } from "sonner";

const Xss = () => {
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState<string[]>([]);
  const [safeComments, setSafeComments] = useState<string[]>([]);

  const vulnerableCode = `// Vulnerable Code - Directly rendering user input
function CommentSection() {
  return (
    <div>
      {comments.map(comment => (
        <div dangerouslySetInnerHTML={{ __html: comment }} />
      ))}
    </div>
  );
}

// Attack Example:
// <script>alert('XSS Attack!')</script>
// <img src=x onerror="alert('Stolen Cookies: ' + document.cookie)">`;

  const secureCode = `// Secure Code - Sanitizing and escaping user input
import DOMPurify from 'dompurify';

function CommentSection() {
  return (
    <div>
      {comments.map(comment => (
        <div>{comment}</div> // React automatically escapes
      ))}
    </div>
  );
}

// Or if HTML is needed:
const sanitized = DOMPurify.sanitize(userInput);
<div dangerouslySetInnerHTML={{ __html: sanitized }} />`;

  const handleVulnerableSubmit = () => {
    setComments([...comments, comment]);
    
    // Simulate XSS attack detection
    if (comment.includes("<script>") || comment.includes("onerror=")) {
      toast.error("⚠️ XSS Attack Detected!", {
        description: "The comment contains malicious script tags that could execute in a real vulnerable application."
      });
    }
    
    setComment("");
  };

  const handleSecureSubmit = () => {
    // This simulates proper sanitization
    const sanitized = comment
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#x27;")
      .replace(/\//g, "&#x2F;");
    
    setSafeComments([...safeComments, sanitized]);
    toast.success("Comment posted safely!", {
      description: "All HTML tags were properly escaped."
    });
    setComment("");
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
                <Code2 className="h-8 w-8 text-destructive" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-foreground">Cross-Site Scripting (XSS) - Reflected</h1>
                <p className="text-muted-foreground">Understanding reflected script injection attacks</p>
              </div>
            </div>
          </div>

          {/* What is XSS */}
          <Card className="p-6 space-y-4">
            <h2 className="text-2xl font-bold text-foreground">What is Reflected XSS?</h2>
            <p className="text-muted-foreground leading-relaxed">
              Reflected XSS is a type of Cross-Site Scripting attack where malicious scripts are immediately 
              reflected back to the user through web application responses (like search results or error messages). 
              The injected script is not stored permanently but executes when the victim clicks a malicious link. These scripts can:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li>Steal session cookies and authentication tokens</li>
              <li>Capture keystrokes and sensitive information</li>
              <li>Redirect users to malicious websites</li>
              <li>Modify page content and steal data</li>
              <li>Perform actions on behalf of the victim</li>
            </ul>
          </Card>

          {/* Interactive Demo */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Vulnerable Version */}
            <Card className="p-6 space-y-4 border-destructive/20">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-destructive" />
                <h3 className="text-xl font-bold text-foreground">Vulnerable Comment Section</h3>
              </div>
              
              <div className="space-y-3">
                <Input
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Try: <script>alert('XSS')</script>"
                  className="bg-background"
                />
                <Button 
                  onClick={handleVulnerableSubmit}
                  className="w-full bg-destructive hover:bg-destructive/90"
                >
                  Post Comment (Vulnerable)
                </Button>
              </div>

              <div className="bg-muted/50 rounded-lg p-4 min-h-[100px] space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Comments (Unescaped):</p>
                {comments.map((c, i) => (
                  <div key={i} className="text-sm text-foreground bg-background p-2 rounded">
                    {c}
                  </div>
                ))}
                {comments.length === 0 && (
                  <p className="text-xs text-muted-foreground italic">No comments yet...</p>
                )}
              </div>
            </Card>

            {/* Secure Version */}
            <Card className="p-6 space-y-4 border-success/20">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-success" />
                <h3 className="text-xl font-bold text-foreground">Secure Comment Section</h3>
              </div>
              
              <div className="space-y-3">
                <Input
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Try the same attack..."
                  className="bg-background"
                />
                <Button 
                  onClick={handleSecureSubmit}
                  className="w-full bg-success hover:bg-success/90"
                >
                  Post Comment (Secure)
                </Button>
              </div>

              <div className="bg-muted/50 rounded-lg p-4 min-h-[100px] space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Comments (Sanitized):</p>
                {safeComments.map((c, i) => (
                  <div key={i} className="text-sm text-foreground bg-background p-2 rounded">
                    {c}
                  </div>
                ))}
                {safeComments.length === 0 && (
                  <p className="text-xs text-muted-foreground italic">No comments yet...</p>
                )}
              </div>
            </Card>
          </div>

          <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
            <p className="text-sm text-foreground">
              <strong>Try this:</strong> Enter <code className="bg-code-bg px-2 py-1 rounded text-primary">&lt;script&gt;alert('XSS')&lt;/script&gt;</code> in both sections. 
              Notice how the secure version escapes the HTML tags!
            </p>
          </div>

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
              <h2 className="text-2xl font-bold text-foreground">How to Prevent XSS</h2>
            </div>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-success mt-1">✓</span>
                <span><strong className="text-foreground">Output Encoding:</strong> Always encode user input before displaying it. React does this automatically, but be careful with dangerouslySetInnerHTML.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-success mt-1">✓</span>
                <span><strong className="text-foreground">Input Validation:</strong> Validate and sanitize all user inputs on both client and server side.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-success mt-1">✓</span>
                <span><strong className="text-foreground">Use Content Security Policy:</strong> Implement CSP headers to restrict which scripts can execute on your pages.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-success mt-1">✓</span>
                <span><strong className="text-foreground">HTTPOnly Cookies:</strong> Set the HTTPOnly flag on cookies to prevent JavaScript access.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-success mt-1">✓</span>
                <span><strong className="text-foreground">Sanitization Libraries:</strong> Use libraries like DOMPurify when you need to allow some HTML but want to remove dangerous content.</span>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Xss;
