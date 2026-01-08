import { useState } from "react";
import Navigation from "@/components/Navigation";
import CodeBlock from "@/components/CodeBlock";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Shield, ShieldCheck, AlertTriangle } from "lucide-react";
import { toast } from "sonner";

const Csrf = () => {
  const [amount, setAmount] = useState("");
  const [email, setEmail] = useState("");
  const [csrfToken] = useState("abc123xyz789"); // Simulated CSRF token
  const [userBalance, setUserBalance] = useState(1000);

  const vulnerableCode = `// Vulnerable Code - No CSRF protection
app.post('/transfer', (req, res) => {
  const { toEmail, amount } = req.body;
  
  // Check if user is authenticated
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  
  // Process transfer - NO CSRF TOKEN CHECK!
  processTransfer(req.session.userId, toEmail, amount);
  res.json({ success: true });
});

// Attack Example - Malicious website can trigger this:
// <form action="https://bank.com/transfer" method="POST">
//   <input name="toEmail" value="attacker@evil.com" />
//   <input name="amount" value="1000" />
// </form>
// <script>document.forms[0].submit();</script>`;

  const secureCode = `// Secure Code - CSRF token validation
const csrf = require('csurf');
const csrfProtection = csrf({ cookie: true });

app.post('/transfer', csrfProtection, (req, res) => {
  const { toEmail, amount, _csrf } = req.body;
  
  // CSRF token is automatically validated by middleware
  // If token is missing or invalid, request is rejected
  
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  
  processTransfer(req.session.userId, toEmail, amount);
  res.json({ success: true });
});

// Frontend includes token in requests:
// <input type="hidden" name="_csrf" value={csrfToken} />
// Or in headers: { 'X-CSRF-Token': csrfToken }`;

  const handleVulnerableTransfer = () => {
    if (!email || !amount) {
      toast.error("Please fill in all fields");
      return;
    }

    const transferAmount = parseFloat(amount);
    
    toast.error("⚠️ CSRF Attack Successful!", {
      description: `$${transferAmount} transferred without verification! No CSRF token checked.`
    });
    
    setUserBalance(prev => prev - transferAmount);
    setAmount("");
    setEmail("");
  };

  const handleSecureTransfer = () => {
    if (!email || !amount) {
      toast.error("Please fill in all fields");
      return;
    }

    // Simulate CSRF token validation
    const transferAmount = parseFloat(amount);
    
    toast.success("✓ Transfer Successful!", {
      description: `$${transferAmount} transferred securely with CSRF token validation.`
    });
    
    setUserBalance(prev => prev - transferAmount);
    setAmount("");
    setEmail("");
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
                <Shield className="h-8 w-8 text-destructive" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-foreground">Cross-Site Request Forgery (CSRF)</h1>
                <p className="text-muted-foreground">Understanding unauthorized action attacks</p>
              </div>
            </div>
          </div>

          {/* What is CSRF */}
          <Card className="p-6 space-y-4">
            <h2 className="text-2xl font-bold text-foreground">What is CSRF?</h2>
            <p className="text-muted-foreground leading-relaxed">
              Cross-Site Request Forgery (CSRF) is an attack that forces authenticated users to perform unwanted actions 
              on a web application. The attacker tricks the victim's browser into sending malicious requests using the 
              victim's credentials. This can lead to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li>Unauthorized money transfers or purchases</li>
              <li>Changing account settings (email, password)</li>
              <li>Posting content or sending messages as the victim</li>
              <li>Deleting data or accounts</li>
              <li>Privilege escalation attacks</li>
            </ul>
          </Card>

          {/* User Balance Display */}
          <Card className="p-6 bg-primary/5 border-primary/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Current Balance</p>
                <p className="text-3xl font-bold text-foreground">${userBalance.toFixed(2)}</p>
              </div>
              <Button 
                onClick={() => setUserBalance(1000)} 
                variant="outline"
                className="text-sm"
              >
                Reset Balance
              </Button>
            </div>
          </Card>

          {/* Interactive Demo */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Vulnerable Version */}
            <Card className="p-6 space-y-4 border-destructive/20">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-destructive" />
                <h3 className="text-xl font-bold text-foreground">Vulnerable Transfer</h3>
              </div>
              
              <div className="space-y-3">
                <div>
                  <label className="text-sm text-muted-foreground">Recipient Email</label>
                  <Input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="recipient@example.com"
                    className="bg-background"
                  />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Amount ($)</label>
                  <Input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="100"
                    className="bg-background"
                  />
                </div>
                <Button 
                  onClick={handleVulnerableTransfer}
                  className="w-full bg-destructive hover:bg-destructive/90"
                >
                  Transfer (No CSRF Protection)
                </Button>
              </div>

              <div className="bg-muted/50 rounded-lg p-4">
                <p className="text-xs text-muted-foreground">
                  <strong>⚠️ Vulnerable:</strong> This form has no CSRF token. 
                  A malicious site could submit this form automatically when you visit it!
                </p>
              </div>
            </Card>

            {/* Secure Version */}
            <Card className="p-6 space-y-4 border-success/20">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-success" />
                <h3 className="text-xl font-bold text-foreground">Secure Transfer</h3>
              </div>
              
              <div className="space-y-3">
                <div>
                  <label className="text-sm text-muted-foreground">Recipient Email</label>
                  <Input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="recipient@example.com"
                    className="bg-background"
                  />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Amount ($)</label>
                  <Input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="100"
                    className="bg-background"
                  />
                </div>
                <div className="bg-success/10 rounded p-2 border border-success/20">
                  <p className="text-xs font-mono text-success">
                    🔒 CSRF Token: {csrfToken}
                  </p>
                </div>
                <Button 
                  onClick={handleSecureTransfer}
                  className="w-full bg-success hover:bg-success/90"
                >
                  Transfer (With CSRF Protection)
                </Button>
              </div>

              <div className="bg-muted/50 rounded-lg p-4">
                <p className="text-xs text-muted-foreground">
                  <strong>✓ Secure:</strong> This form includes a CSRF token that validates 
                  the request came from your actual site, not a malicious one.
                </p>
              </div>
            </Card>
          </div>

          <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
            <p className="text-sm text-foreground">
              <strong>How it works:</strong> Without CSRF protection, if you visit a malicious website while logged in, 
              that site could submit a hidden form to transfer your money. The CSRF token prevents this by requiring 
              a unique, unpredictable token with each request.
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
              <h2 className="text-2xl font-bold text-foreground">How to Prevent CSRF</h2>
            </div>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-success mt-1">✓</span>
                <span><strong className="text-foreground">CSRF Tokens:</strong> Generate unique, unpredictable tokens for each session and validate them on the server for state-changing operations.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-success mt-1">✓</span>
                <span><strong className="text-foreground">SameSite Cookies:</strong> Set SameSite=Strict or SameSite=Lax on session cookies to prevent browsers from sending them with cross-site requests.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-success mt-1">✓</span>
                <span><strong className="text-foreground">Double Submit Cookie:</strong> Send the CSRF token both as a cookie and as a request parameter, and verify they match.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-success mt-1">✓</span>
                <span><strong className="text-foreground">Custom Headers:</strong> Use custom headers (like X-Requested-With) that browsers cannot send cross-origin without CORS approval.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-success mt-1">✓</span>
                <span><strong className="text-foreground">User Interaction:</strong> For sensitive actions, require additional user interaction like re-authentication or CAPTCHA.</span>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Csrf;
