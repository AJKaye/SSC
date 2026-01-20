import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Target, 
  ArrowRight, 
  Database, 
  Brain, 
  Sparkles, 
  BarChart3,
  CheckCircle2,
  Layers,
  Zap,
  FolderOpen
} from 'lucide-react';

const features = [
  {
    icon: Database,
    title: 'Data Assessment',
    description: 'Evaluate data availability, quality, and structure'
  },
  {
    icon: Brain,
    title: 'ML Opportunities',
    description: 'Identify supervised & unsupervised learning use cases'
  },
  {
    icon: Sparkles,
    title: 'GenAI Analysis',
    description: 'Discover LLM and RAG implementation potential'
  },
  {
    icon: BarChart3,
    title: 'Impact Scoring',
    description: 'Prioritize implementations by business value'
  }
];

const benefits = [
  'Structured methodology for AI opportunity analysis',
  'Real-time AI method recommendations',
  'Business-friendly language (no data science jargon)',
  'Exportable assessment reports (PDF & JSON)',
  'Save and resume assessments anytime'
];

export const LandingPage = ({ onStart, onViewSaved, hasSession }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center shadow-primary">
              <Target className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display text-lg font-bold text-foreground">
                AI Diagnostic Tool
              </h1>
              <p className="text-xs text-muted-foreground">by SS&C Technologies</p>
            </div>
          </div>
          <Badge variant="info" className="hidden sm:flex gap-1">
            <Zap className="w-3 h-3" />
            Business Analyst Edition
          </Badge>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 py-16 md:py-24 relative">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="outline" className="mb-6 px-4 py-1.5">
              <Sparkles className="w-3 h-3 mr-2" />
              AI Opportunity Assessment
            </Badge>
            
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Discover AI Opportunities in Your{' '}
              <span className="gradient-text">Business Processes</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              A comprehensive diagnostic questionnaire designed for Business Analysts to identify 
              where AI—from traditional ML to modern LLMs—can transform your workflows.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="xl" 
                variant="premium"
                onClick={onStart}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className="gap-2 group"
              >
                Start Assessment
                <ArrowRight className={cn(
                  "w-5 h-5 transition-transform duration-200",
                  isHovered && "translate-x-1"
                )} />
              </Button>
              {hasSession && onViewSaved && (
                <Button size="xl" variant="outline" onClick={onViewSaved} className="gap-2">
                  <FolderOpen className="w-5 h-5" />
                  View Saved
                </Button>
              )}
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-border/50">
              <div>
                <p className="text-3xl font-bold text-primary mb-1">6</p>
                <p className="text-sm text-muted-foreground">Assessment Sections</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary mb-1">10+</p>
                <p className="text-sm text-muted-foreground">AI Methods Covered</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary mb-1">~10min</p>
                <p className="text-sm text-muted-foreground">To Complete</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
              Comprehensive AI Analysis Framework
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our diagnostic tool covers all aspects of AI implementation potential
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <Card 
                key={index}
                className="group card-interactive border-0 bg-card shadow-md"
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <div>
              <Badge variant="supervised" className="mb-4">For Business Analysts</Badge>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-6">
                Bridge the Gap Between Business & AI
              </h2>
              <p className="text-muted-foreground mb-8">
                You don&apos;t need to be a data scientist to identify AI opportunities. Our questionnaire 
                translates technical AI concepts into business language, helping you make informed 
                recommendations.
              </p>
              
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <Card className="shadow-xl border-0 overflow-hidden">
                <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-6 border-b">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                      <Layers className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-sm">Sample Assessment</p>
                      <p className="text-xs text-muted-foreground">Invoice Processing Analysis</p>
                    </div>
                  </div>
                </div>
                <CardContent className="p-6 space-y-4">
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-muted-foreground">TOP RECOMMENDATIONS</p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="supervised">Classification</Badge>
                      <Badge variant="generative">NLP Extraction</Badge>
                      <Badge variant="unsupervised">Anomaly Detection</Badge>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-muted-foreground">PRIORITY SCORE</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                        <div className="h-full w-4/5 bg-gradient-to-r from-primary to-success rounded-full" />
                      </div>
                      <span className="text-sm font-bold text-primary">82/100</span>
                    </div>
                  </div>
                  <div className="pt-2 border-t">
                    <p className="text-xs text-muted-foreground">
                      Estimated time savings: <span className="font-semibold text-success">40+ hours/week</span>
                    </p>
                  </div>
                </CardContent>
              </Card>
              
              {/* Decorative elements */}
              <div className="absolute -z-10 -top-4 -right-4 w-full h-full rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 blur-sm" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary/5 via-primary/10 to-accent/5">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
            Ready to Discover AI Opportunities?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Complete the assessment in about 10 minutes and receive actionable AI recommendations 
            tailored to your specific business process.
          </p>
          <Button 
            size="xl" 
            variant="premium"
            onClick={onStart}
            className="gap-2"
          >
            Begin Assessment
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Target className="w-4 h-4 text-primary" />
              </div>
              <span className="text-sm text-muted-foreground">
                AI Diagnostic Tool by SS&C Technologies
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} SS&C Technologies. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
