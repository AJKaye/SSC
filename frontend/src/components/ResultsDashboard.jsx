import React, { useMemo } from 'react';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { AIIndicatorBadge } from '@/components/AIIndicator';
import { AI_METHODS, QUESTIONS, generateSuggestedFileName } from '@/data/questionnaireData';
import { 
  Download, 
  ArrowLeft, 
  CheckCircle2, 
  TrendingUp, 
  Clock, 
  AlertTriangle,
  Target,
  Sparkles,
  Database,
  Layers,
  FileText,
  BarChart3,
  FileDown,
  FileJson,
  Zap
} from 'lucide-react';

const categoryConfig = {
  supervised: {
    label: 'Supervised Learning',
    color: 'supervised',
    icon: Target,
    description: 'Models that learn from labeled historical data to make predictions'
  },
  unsupervised: {
    label: 'Unsupervised Learning',
    color: 'unsupervised',
    icon: Layers,
    description: 'Models that discover patterns without predefined labels'
  },
  generative: {
    label: 'NLP & Generative AI',
    color: 'generative',
    icon: Sparkles,
    description: 'Natural Language Processing and Large Language Models'
  },
  specialized: {
    label: 'Specialized AI',
    color: 'info',
    icon: Zap,
    description: 'Recommendations, optimization, reinforcement learning, and graph analysis'
  }
};

export const ResultsDashboard = ({ 
  answers, 
  results: providedResults,
  assessmentId,
  onRestart, 
  onExportPDF,
  onExportJSON 
}) => {
  const processName = answers?.intro?.processName || 'Untitled Process';
  const suggestedFileName = generateSuggestedFileName(processName);

  // Calculate AI method scores based on answers
  const methodScores = useMemo(() => {
    const scores = {};
    
    // Initialize all methods with 0
    Object.keys(AI_METHODS).forEach(key => {
      scores[key] = { count: 0, relevance: 0 };
    });

    // Iterate through all answers and collect indicators
    Object.entries(QUESTIONS).forEach(([sectionId, questions]) => {
      questions.forEach(question => {
        const answer = answers?.[sectionId]?.[question.id];
        if (!answer || !question.options) return;

        if (question.type === 'checkbox' && Array.isArray(answer)) {
          question.options.forEach(option => {
            if (answer.includes(option.value) && option.aiIndicators) {
              option.aiIndicators.forEach(indicator => {
                if (scores[indicator]) {
                  scores[indicator].count += 1;
                  scores[indicator].relevance += 1;
                }
              });
            }
          });
        } else if (question.type === 'radio' || question.type === 'select') {
          const selectedOption = question.options.find(opt => opt.value === answer);
          if (selectedOption?.aiIndicators) {
            selectedOption.aiIndicators.forEach(indicator => {
              if (scores[indicator]) {
                scores[indicator].count += 1;
                scores[indicator].relevance += 1;
              }
            });
          }
        }
      });
    });

    return scores;
  }, [answers]);

  // Get top recommendations
  const topRecommendations = useMemo(() => {
    return Object.entries(methodScores)
      .filter(([_, score]) => score.count > 0)
      .sort((a, b) => b[1].count - a[1].count)
      .slice(0, 8)
      .map(([methodId, score]) => ({
        ...AI_METHODS[methodId],
        id: methodId,
        score: score.count,
        maxScore: 10 // Normalized
      }));
  }, [methodScores]);

  // Group recommendations by category
  const groupedRecommendations = useMemo(() => {
    const groups = { supervised: [], unsupervised: [], generative: [], specialized: [] };
    
    Object.entries(methodScores)
      .filter(([_, score]) => score.count > 0)
      .forEach(([methodId]) => {
        const method = AI_METHODS[methodId];
        if (method && groups[method.category] !== undefined) {
          groups[method.category].push(methodId);
        }
      });
    
    return groups;
  }, [methodScores]);

  // Calculate impact metrics
  const impactMetrics = useMemo(() => {
    const timeSpent = answers?.impact?.timeSpent || 0;
    const errorCost = answers?.impact?.errorCost;
    const scalability = answers?.impact?.scalability;

    const errorCostWeights = { critical: 5, high: 4, moderate: 3, low: 2 };
    const scalabilityWeights = { rapid: 5, moderate: 3, stable: 1 };

    const errorScore = errorCostWeights[errorCost] || 1;
    const scaleScore = scalabilityWeights[scalability] || 1;
    
    // Priority score (0-100)
    const priorityScore = Math.min(100, Math.round(
      (timeSpent / 2) + (errorScore * 10) + (scaleScore * 8)
    ));

    // Estimated ROI potential
    const roiPotential = timeSpent > 50 ? 'High' : timeSpent > 20 ? 'Medium' : 'Low';

    return {
      timeSpent,
      errorCost,
      scalability,
      priorityScore,
      roiPotential,
      automationPotential: topRecommendations.length > 3 ? 'High' : topRecommendations.length > 1 ? 'Medium' : 'Low'
    };
  }, [answers, topRecommendations]);

  // Data readiness assessment
  const dataReadiness = useMemo(() => {
    const volume = answers?.dataFoundation?.dataVolume;
    const quality = answers?.dataFoundation?.dataQuality;
    const structure = answers?.dataFoundation?.dataStructure || [];

    const volumeScores = { large: 100, substantial: 80, moderate: 50, minimal: 20 };
    const qualityScores = { excellent: 100, good: 75, fair: 50, poor: 25 };

    const volumeScore = volumeScores[volume] || 0;
    const qualityScore = qualityScores[quality] || 0;
    const structureScore = structure.length * 20;

    return {
      overallScore: Math.min(100, Math.round((volumeScore + qualityScore + structureScore) / 3)),
      volume,
      quality,
      hasStructured: structure.includes('structured'),
      hasUnstructured: structure.includes('unstructuredText'),
      hasTimeSeries: structure.includes('timeSeries')
    };
  }, [answers]);

  // Use provided results or calculated ones
  const finalDataReadiness = providedResults?.data_readiness_score ?? dataReadiness.overallScore;
  const finalPriorityScore = providedResults?.priority_score ?? impactMetrics.priorityScore;
  const finalRecommendations = providedResults?.recommendations ?? topRecommendations;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={onRestart}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="font-display text-xl font-bold text-foreground">
                Assessment Results
              </h1>
              <p className="text-sm text-muted-foreground">{processName}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {assessmentId && onExportPDF && (
              <Button onClick={onExportPDF} variant="outline" className="gap-2">
                <FileDown className="w-4 h-4" />
                PDF
              </Button>
            )}
            <Button onClick={onExportJSON} className="gap-2">
              <FileJson className="w-4 h-4" />
              JSON
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8 max-w-6xl">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Data Readiness */}
          <Card className="relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-full" />
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <Database className="w-5 h-5 text-primary" />
                Data Readiness
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end gap-2 mb-3">
                <span className="text-4xl font-bold text-primary">{finalDataReadiness}</span>
                <span className="text-muted-foreground mb-1">/100</span>
              </div>
              <Progress value={finalDataReadiness} className="h-2 mb-3" />
              <div className="flex flex-wrap gap-1">
                {dataReadiness.hasStructured && (
                  <Badge variant="outline" className="text-xs">Structured</Badge>
                )}
                {dataReadiness.hasUnstructured && (
                  <Badge variant="outline" className="text-xs">Unstructured</Badge>
                )}
                {dataReadiness.hasTimeSeries && (
                  <Badge variant="outline" className="text-xs">Time Series</Badge>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Implementation Priority */}
          <Card className="relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-success/10 to-transparent rounded-bl-full" />
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <TrendingUp className="w-5 h-5 text-success" />
                Priority Score
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end gap-2 mb-3">
                <span className="text-4xl font-bold text-success">{finalPriorityScore}</span>
                <span className="text-muted-foreground mb-1">/100</span>
              </div>
              <Progress value={finalPriorityScore} className="h-2 mb-3" />
              <div className="flex gap-2 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {impactMetrics.timeSpent}h/week
                </span>
                <span className="flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" />
                  {impactMetrics.errorCost || 'N/A'} risk
                </span>
              </div>
            </CardContent>
          </Card>

          {/* AI Opportunities */}
          <Card className="relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-accent/10 to-transparent rounded-bl-full" />
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <Sparkles className="w-5 h-5 text-accent" />
                AI Opportunities
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end gap-2 mb-3">
                <span className="text-4xl font-bold text-accent">{finalRecommendations.length}</span>
                <span className="text-muted-foreground mb-1">methods identified</span>
              </div>
              <div className="flex gap-2">
                <Badge variant="supervised" className="text-xs">
                  {groupedRecommendations.supervised.length} Supervised
                </Badge>
                <Badge variant="generative" className="text-xs">
                  {groupedRecommendations.generative.length} GenAI
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Top Recommendations */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              Top AI Recommendations
            </CardTitle>
            <CardDescription>
              Based on your process analysis, these AI methods have the highest potential impact
            </CardDescription>
          </CardHeader>
          <CardContent>
            {finalRecommendations.length > 0 ? (
              <div className="space-y-4">
                {finalRecommendations.map((rec, index) => (
                  <div 
                    key={rec.id}
                    className={cn(
                      "flex items-start gap-4 p-4 rounded-xl border-2 transition-all",
                      index === 0 ? "border-primary bg-primary/5" : "border-border"
                    )}
                  >
                    <div className={cn(
                      "flex items-center justify-center w-10 h-10 rounded-xl font-bold text-lg",
                      index === 0 
                        ? "bg-primary text-primary-foreground" 
                        : "bg-secondary text-secondary-foreground"
                    )}>
                      {index + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <h3 className="font-semibold text-foreground">{rec.name}</h3>
                        <Badge variant={categoryConfig[rec.category]?.color}>
                          {categoryConfig[rec.category]?.label}
                        </Badge>
                        {index === 0 && (
                          <Badge variant="success">Top Pick</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        {rec.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {rec.useCases.map((useCase, i) => (
                          <span 
                            key={i}
                            className="text-xs px-2 py-1 rounded-full bg-secondary text-secondary-foreground"
                          >
                            {useCase}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">{rec.score}</div>
                      <div className="text-xs text-muted-foreground">relevance</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">No Specific Recommendations</h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  Based on your answers, we couldn&apos;t identify specific AI methods. 
                  Consider reviewing your data availability and process requirements.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Category Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Object.entries(categoryConfig).map(([category, config]) => {
            const methods = groupedRecommendations[category] || [];
            const Icon = config.icon;
            
            return (
              <Card key={category} className={cn(
                "transition-all",
                methods.length > 0 ? "border-l-4 border-l-" + config.color : "opacity-60"
              )}>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Icon className={cn("w-5 h-5", `text-ai-${category}`)} />
                    {config.label}
                  </CardTitle>
                  <CardDescription className="text-xs">
                    {config.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {methods.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {methods.map(methodId => (
                        <AIIndicatorBadge key={methodId} methodId={methodId} />
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground italic">
                      No opportunities identified
                    </p>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Pain Points & Success Metrics */}
        {(answers?.impact?.currentPainPoints || answers?.impact?.successMetrics) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {answers?.impact?.currentPainPoints && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <AlertTriangle className="w-5 h-5 text-warning" />
                    Current Pain Points
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                    {answers.impact.currentPainPoints}
                  </p>
                </CardContent>
              </Card>
            )}
            {answers?.impact?.successMetrics && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <BarChart3 className="w-5 h-5 text-success" />
                    Success Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                    {answers.impact.successMetrics}
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* Export Section */}
        <Card className="bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
          <CardContent className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6">
            <div className="text-center sm:text-left">
              <h3 className="font-semibold text-foreground mb-1">
                Save Your Assessment
              </h3>
              <p className="text-sm text-muted-foreground">
                Suggested filename: <code className="bg-secondary px-2 py-0.5 rounded text-xs">{suggestedFileName}</code>
              </p>
              {assessmentId && (
                <p className="text-xs text-success mt-1">
                  <CheckCircle2 className="w-3 h-3 inline mr-1" />
                  Saved to server
                </p>
              )}
            </div>
            <div className="flex gap-3 flex-wrap justify-center">
              <Button variant="outline" onClick={onRestart}>
                Start New Assessment
              </Button>
              {assessmentId && onExportPDF && (
                <Button variant="outline" onClick={onExportPDF} className="gap-2">
                  <FileDown className="w-4 h-4" />
                  Export PDF
                </Button>
              )}
              <Button onClick={onExportJSON} className="gap-2">
                <FileJson className="w-4 h-4" />
                Export JSON
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default ResultsDashboard;
