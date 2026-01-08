import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface SecurityCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  severity: "high" | "medium" | "low";
  onClick?: () => void;
}

const SecurityCard = ({ title, description, icon: Icon, severity, onClick }: SecurityCardProps) => {
  const severityColors = {
    high: "bg-destructive/10 text-destructive border-destructive/20",
    medium: "bg-warning/10 text-warning border-warning/20",
    low: "bg-primary/10 text-primary border-primary/20",
  };

  return (
    <Card 
      className={cn(
        "p-6 hover:border-primary/50 transition-all cursor-pointer group",
        "hover:shadow-lg hover:shadow-primary/5"
      )}
      onClick={onClick}
    >
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <div className="flex-1 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-bold text-lg text-foreground">{title}</h3>
            <Badge variant="outline" className={cn("capitalize", severityColors[severity])}>
              {severity}
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
        </div>
      </div>
    </Card>
  );
};

export default SecurityCard;
