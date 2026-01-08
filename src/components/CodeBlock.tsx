import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface CodeBlockProps {
  code: string;
  language?: string;
  type: "vulnerable" | "secure";
  title?: string;
}

const CodeBlock = ({ code, language = "javascript", type, title }: CodeBlockProps) => {
  return (
    <div className="space-y-2">
      {title && (
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-semibold text-foreground">{title}</h4>
          <Badge 
            variant="outline" 
            className={cn(
              type === "vulnerable" 
                ? "bg-destructive/10 text-destructive border-destructive/20" 
                : "bg-success/10 text-success border-success/20"
            )}
          >
            {type === "vulnerable" ? "⚠️ Vulnerable" : "✓ Secure"}
          </Badge>
        </div>
      )}
      <Card className="bg-code-bg border-code-border overflow-hidden">
        <pre className="p-4 overflow-x-auto">
          <code className="text-sm font-mono text-foreground/90">
            {code}
          </code>
        </pre>
      </Card>
    </div>
  );
};

export default CodeBlock;
