import { useState } from "react";
import Navigation from "@/components/Navigation";
import CodeBlock from "@/components/CodeBlock";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { MousePointerClick, ShieldCheck, AlertTriangle } from "lucide-react";
import { toast } from "sonner";

const Clickjacking = () => {
  const [showOverlay, setShowOverlay] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  const vulnerableCode = `// Vulnerable - No protection against framing
<!DOCTYPE html>
<html>
<head>
  <title>Banking App</title>
</head>
<body>
  <button id="transferBtn">Transfer $1000</button>
</body>
</html>

// Attacker's malicious page:
<iframe src="https://bank.com/transfer" 
        style="opacity: 0; position: absolute;"></iframe>
<button>Click here for free prize!</button>`;

  const secureCode = `// Secure - Multiple layers of protection

// 1. X-Frame-Options Header
app.use((req, res, next) => {
  res.setHeader('X-Frame-Options', 'DENY');
  next();
});

// 2. Content Security Policy
app.use((req, res, next) => {
  res.setHeader(
    'Content-Security-Policy',
    "frame-ancestors 'none'"
  );
  next();
});

// 3. Frame-busting JavaScript
if (window.top !== window.self) {
  window.top.location = window.self.location;
}`;

  const handleVulnerableClick = () => {
    setClickCount(prev => prev + 1);
    toast.error("⚠️ You clicked the hidden button!", {
      description: "In a real attack, this could have transferred money or changed your password."
    });
  };

  const handleSecureClick = () => {
    toast.success("✓ Protected Click", {
      description: "This page has frame-busting protection enabled."
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Header */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg bg-warning/10">
                <MousePointerClick className="h-8 w-8 text-warning" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-foreground">Clickjacking</h1>
                <p className="text-muted-foreground">Understanding UI redressing attacks</p>
              </div>
            </div>
          </div>

          {/* What is Clickjacking */}
          <Card className="p-6 space-y-4">
            <h2 className="text-2xl font-bold text-foreground">What is Clickjacking?</h2>
            <p className="text-muted-foreground leading-relaxed">
              Clickjacking (also known as UI redressing) is an attack where a malicious site tricks users into 
              clicking on something different from what they perceive. The attacker loads a legitimate page in a 
              transparent iframe and overlays it with a fake interface. When users click what they think is harmless, 
              they're actually clicking the hidden legitimate page. This can lead to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li>Unauthorized money transfers or purchases</li>
              <li>Changing account settings or passwords</li>
              <li>Granting permissions to applications</li>
              <li>Following/unfollowing on social media</li>
              <li>Downloading malware</li>
            </ul>
          </Card>

          {/* Interactive Demo */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Vulnerable Demo */}
            <Card className="p-6 space-y-4 border-warning/20">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-warning" />
                <h3 className="text-xl font-bold text-foreground">Vulnerable Page</h3>
              </div>

              <div className="relative bg-muted/50 rounded-lg p-6 min-h-[300px] overflow-hidden">
                <div className="space-y-4">
                  <div className="text-center space-y-2">
                    <h4 className="text-lg font-semibold text-foreground">🎁 Win a Free Prize!</h4>
                    <p className="text-sm text-muted-foreground">Click the button below to claim your reward</p>
                  </div>
                  
                  <div className="relative">
                    <Button 
                      className="w-full bg-gradient-to-r from-warning to-warning/80"
                      onClick={() => setShowOverlay(!showOverlay)}
                    >
                      {showOverlay ? "Hide Attack" : "Show Hidden Button"}
                    </Button>
                    
                    {/* Hidden malicious button overlay */}
                    {showOverlay && (
                      <div className="absolute inset-0 bg-destructive/90 flex items-center justify-center rounded-md">
                        <Button 
                          onClick={handleVulnerableClick}
                          variant="destructive"
                          className="relative z-10"
                        >
                          Transfer $1000 (Hidden)
                        </Button>
                      </div>
                    )}
                  </div>

                  {clickCount > 0 && (
                    <Alert className="border-destructive/20 bg-destructive/10">
                      <AlertDescription className="text-sm">
                        You've accidentally clicked the hidden button {clickCount} time(s)! 
                        In a real attack, money would be transferred.
                      </AlertDescription>
                    </Alert>
                  )}
                </div>
              </div>

              <div className="bg-warning/5 border border-warning/20 rounded-lg p-4">
                <p className="text-sm text-foreground">
                  <strong>Demo:</strong> Toggle "Show Hidden Button" to see how a malicious button can be hidden under an innocent-looking interface.
                </p>
              </div>
            </Card>

            {/* Secure Demo */}
            <Card className="p-6 space-y-4 border-success/20">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-success" />
                <h3 className="text-xl font-bold text-foreground">Protected Page</h3>
              </div>

              <div className="bg-muted/50 rounded-lg p-6 min-h-[300px] flex flex-col justify-center space-y-4">
                <div className="text-center space-y-4">
                  <div className="p-4 rounded-full bg-success/10 w-16 h-16 flex items-center justify-center mx-auto">
                    <ShieldCheck className="h-8 w-8 text-success" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-2">Frame Protection Active</h4>
                    <p className="text-sm text-muted-foreground">
                      This page cannot be embedded in an iframe and has clickjacking protection enabled.
                    </p>
                  </div>
                  <Button 
                    onClick={handleSecureClick}
                    className="bg-success hover:bg-success/90"
                  >
                    Transfer Money (Protected)
                  </Button>
                </div>
              </div>

              <div className="bg-success/5 border border-success/20 rounded-lg p-4">
                <p className="text-sm text-foreground">
                  <strong>Protection:</strong> This page uses X-Frame-Options and CSP headers to prevent iframe embedding.
                </p>
              </div>
            </Card>
          </div>

          {/* Visual Explanation */}
          <Card className="p-6 space-y-4">
            <h2 className="text-2xl font-bold text-foreground">How Clickjacking Works</h2>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="space-y-2 p-4 bg-muted/30 rounded-lg">
                <div className="font-bold text-foreground">1. Setup</div>
                <p className="text-sm text-muted-foreground">Attacker creates a fake page with an attractive offer or game</p>
              </div>
              <div className="space-y-2 p-4 bg-muted/30 rounded-lg">
                <div className="font-bold text-foreground">2. Overlay</div>
                <p className="text-sm text-muted-foreground">Loads victim site in transparent iframe positioned over the fake content</p>
              </div>
              <div className="space-y-2 p-4 bg-muted/30 rounded-lg">
                <div className="font-bold text-foreground">3. Attack</div>
                <p className="text-sm text-muted-foreground">User clicks thinking they're interacting with fake page, but clicks the hidden iframe</p>
              </div>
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
              <h2 className="text-2xl font-bold text-foreground">How to Prevent Clickjacking</h2>
            </div>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-success mt-1">✓</span>
                <span><strong className="text-foreground">X-Frame-Options Header:</strong> Set to DENY or SAMEORIGIN to prevent your site from being framed. This is the most effective protection.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-success mt-1">✓</span>
                <span><strong className="text-foreground">Content Security Policy:</strong> Use frame-ancestors directive in CSP header for modern browsers with more granular control.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-success mt-1">✓</span>
                <span><strong className="text-foreground">Frame-busting JavaScript:</strong> Add JavaScript code that breaks out of frames, though this should be a backup to headers.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-success mt-1">✓</span>
                <span><strong className="text-foreground">SameSite Cookies:</strong> Use SameSite cookie attribute to prevent cookies from being sent in cross-site iframe contexts.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-success mt-1">✓</span>
                <span><strong className="text-foreground">User Confirmation:</strong> For sensitive actions, require additional confirmation or re-authentication.</span>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Clickjacking;
