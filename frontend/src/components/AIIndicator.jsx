import React from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp, 
  GitBranch, 
  Activity, 
  Circle, 
  AlertTriangle, 
  FileText, 
  BookOpen, 
  Search, 
  Sparkles, 
  Eye,
  Layers,
  Minimize2,
  ThumbsUp,
  Gamepad2,
  Network,
  Settings
} from 'lucide-react';
import { AI_METHODS } from '@/data/questionnaireData';

const iconMap = {
  TrendingUp,
  GitBranch,
  Activity,
  Circle,
  AlertTriangle,
  FileText,
  BookOpen,
  Search,
  Sparkles,
  Eye,
  Layers,
  Minimize2,
  ThumbsUp,
  Gamepad2,
  Network,
  Settings
};

const categoryVariantMap = {
  supervised: 'supervised',
  unsupervised: 'unsupervised',
  generative: 'generative',
  specialized: 'info',
  data: 'data'
};

export const AIIndicatorBadge = ({ methodId, showDescription = false, size = 'default' }) => {
  const method = AI_METHODS[methodId];
  if (!method) return null;

  const Icon = iconMap[method.icon] || Circle;
  const variant = categoryVariantMap[method.category] || 'default';

  return (
    <div className={cn(
      "inline-flex flex-col gap-1",
      size === 'large' && "gap-2"
    )}>
      <Badge 
        variant={variant}
        className={cn(
          "gap-1.5",
          size === 'large' && "px-4 py-2 text-sm"
        )}
      >
        <Icon className={cn("w-3 h-3", size === 'large' && "w-4 h-4")} />
        {method.name}
      </Badge>
      {showDescription && (
        <p className="text-xs text-muted-foreground max-w-xs">
          {method.description}
        </p>
      )}
    </div>
  );
};

export const AIIndicatorPanel = ({ indicators = [], className }) => {
  if (!indicators || indicators.length === 0) return null;

  // Group indicators by category
  const groupedIndicators = indicators.reduce((acc, indicator) => {
    const method = AI_METHODS[indicator];
    if (method) {
      if (!acc[method.category]) {
        acc[method.category] = [];
      }
      acc[method.category].push(indicator);
    }
    return acc;
  }, {});

  const categoryLabels = {
    supervised: 'Supervised Learning',
    unsupervised: 'Unsupervised Learning',
    generative: 'NLP & Generative AI',
    specialized: 'Specialized AI Methods'
  };

  return (
    <div className={cn(
      "rounded-xl border border-primary/20 bg-primary/5 p-4 animate-fade-in",
      className
    )}>
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="w-4 h-4 text-primary" />
        <span className="text-sm font-semibold text-primary">AI Opportunities Detected</span>
      </div>
      
      <div className="space-y-3">
        {Object.entries(groupedIndicators).map(([category, methods]) => (
          <div key={category}>
            <p className="text-xs font-medium text-muted-foreground mb-2">
              {categoryLabels[category]}
            </p>
            <div className="flex flex-wrap gap-2">
              {methods.map((methodId) => (
                <AIIndicatorBadge key={methodId} methodId={methodId} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const AIIndicatorCard = ({ methodId, selected = false, onClick }) => {
  const method = AI_METHODS[methodId];
  if (!method) return null;

  const Icon = iconMap[method.icon] || Circle;
  const variant = categoryVariantMap[method.category];

  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full text-left p-4 rounded-xl border-2 transition-all duration-200",
        selected 
          ? "border-primary bg-primary/5 shadow-primary" 
          : "border-border bg-card hover:border-primary/30 hover:bg-primary/5"
      )}
    >
      <div className="flex items-start gap-3">
        <div className={cn(
          "p-2 rounded-lg",
          selected ? "bg-primary text-primary-foreground" : "bg-secondary"
        )}>
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-semibold text-foreground">{method.name}</h4>
            <Badge variant={variant} className="text-xs">
              {method.category}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground mb-2">
            {method.description}
          </p>
          <div className="flex flex-wrap gap-1">
            {method.useCases.slice(0, 3).map((useCase, i) => (
              <span 
                key={i}
                className="text-xs px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground"
              >
                {useCase}
              </span>
            ))}
          </div>
        </div>
      </div>
    </button>
  );
};

export default AIIndicatorBadge;
