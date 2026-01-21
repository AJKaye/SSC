import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { StepIndicator } from '@/components/StepIndicator';
import { QuestionCard } from '@/components/QuestionCard';
import { SECTIONS, QUESTIONS } from '@/data/questionnaireData';
import { 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2,
  ClipboardList,
  Database,
  Target,
  Layers,
  Sparkles,
  BarChart3,
  Zap
} from 'lucide-react';

const sectionIcons = {
  intro: ClipboardList,
  dataFoundation: Database,
  supervised: Target,
  unsupervised: Layers,
  generative: Sparkles,
  specialized: Zap,
  impact: BarChart3
};

export const QuestionnaireWizard = ({ onComplete, onCreateAssessment, existingAssessment }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [answers, setAnswers] = useState(existingAssessment?.answers || {});
  const [animationDirection, setAnimationDirection] = useState('right');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [assessmentId, setAssessmentId] = useState(existingAssessment?.id || null);
  const [isSaving, setIsSaving] = useState(false);

  // Load existing assessment answers
  useEffect(() => {
    if (existingAssessment?.answers) {
      setAnswers(existingAssessment.answers);
      setAssessmentId(existingAssessment.id);
    }
  }, [existingAssessment]);

  const currentSection = SECTIONS[currentStep];
  const currentQuestions = useMemo(() => 
    QUESTIONS[currentSection.id] || [], 
    [currentSection.id]
  );
  const currentQuestion = currentQuestions[currentQuestionIndex];

  // Calculate overall progress
  const totalQuestions = Object.values(QUESTIONS).flat().length;
  const answeredQuestions = Object.values(answers).reduce((count, sectionAnswers) => {
    return count + Object.keys(sectionAnswers || {}).filter(key => {
      const val = sectionAnswers[key];
      return val !== undefined && val !== '' && val !== null && 
             (Array.isArray(val) ? val.length > 0 : true);
    }).length;
  }, 0);
  const overallProgress = Math.round((answeredQuestions / totalQuestions) * 100);

  // Check if current section is complete
  const isSectionComplete = useCallback(() => {
    const sectionAnswers = answers[currentSection.id] || {};
    const requiredQuestions = currentQuestions.filter(q => q.required);
    
    return requiredQuestions.every(q => {
      const answer = sectionAnswers[q.id];
      return answer !== undefined && answer !== '' && answer !== null &&
             (Array.isArray(answer) ? answer.length > 0 : true);
    });
  }, [answers, currentSection.id, currentQuestions]);

  // Handle answer change
  const handleAnswerChange = useCallback((questionId, value) => {
    setAnswers(prev => ({
      ...prev,
      [currentSection.id]: {
        ...(prev[currentSection.id] || {}),
        [questionId]: value
      }
    }));

    // Create assessment when process name is provided (first question)
    if (currentSection.id === 'intro' && questionId === 'processName' && value && !assessmentId && onCreateAssessment) {
      onCreateAssessment(value, '', '').then(assessment => {
        if (assessment) {
          setAssessmentId(assessment.id);
        }
      });
    }
  }, [currentSection.id, assessmentId, onCreateAssessment]);

  // Navigation handlers
  const goToNextQuestion = useCallback(async () => {
    // Auto-create assessment after intro section is complete
    if (currentSection.id === 'intro' && currentQuestionIndex === currentQuestions.length - 1 && !assessmentId && onCreateAssessment) {
      const introAnswers = answers.intro || {};
      const assessment = await onCreateAssessment(
        introAnswers.processName || 'Untitled Process',
        introAnswers.processDescription || '',
        introAnswers.processDepartment || ''
      );
      if (assessment) {
        setAssessmentId(assessment.id);
      }
    }

    if (currentQuestionIndex < currentQuestions.length - 1) {
      setAnimationDirection('right');
      setCurrentQuestionIndex(prev => prev + 1);
    } else if (currentStep < SECTIONS.length - 1) {
      // Move to next section
      setCompletedSteps(prev => [...new Set([...prev, currentStep])]);
      setAnimationDirection('right');
      setCurrentStep(prev => prev + 1);
      setCurrentQuestionIndex(0);
    } else {
      // Complete the questionnaire
      setCompletedSteps(prev => [...new Set([...prev, currentStep])]);
      onComplete(answers);
    }
  }, [currentQuestionIndex, currentQuestions.length, currentStep, answers, onComplete, currentSection.id, assessmentId, onCreateAssessment]);

  const goToPrevQuestion = useCallback(() => {
    if (currentQuestionIndex > 0) {
      setAnimationDirection('left');
      setCurrentQuestionIndex(prev => prev - 1);
    } else if (currentStep > 0) {
      setAnimationDirection('left');
      setCurrentStep(prev => prev - 1);
      const prevQuestions = QUESTIONS[SECTIONS[currentStep - 1].id] || [];
      setCurrentQuestionIndex(prevQuestions.length - 1);
    }
  }, [currentQuestionIndex, currentStep]);

  const goToStep = useCallback((stepIndex) => {
    setAnimationDirection(stepIndex > currentStep ? 'right' : 'left');
    setCurrentStep(stepIndex);
    setCurrentQuestionIndex(0);
  }, [currentStep]);

  // Get current answer
  const currentAnswer = answers[currentSection.id]?.[currentQuestion?.id];

  // Check if current answer is valid
  const isCurrentAnswerValid = currentQuestion ? (
    currentAnswer !== undefined && 
    currentAnswer !== '' && 
    currentAnswer !== null &&
    (Array.isArray(currentAnswer) ? currentAnswer.length > 0 : true)
  ) : false;

  // Check if it's the last question
  const isLastQuestion = currentStep === SECTIONS.length - 1 && 
                         currentQuestionIndex === currentQuestions.length - 1;

  const SectionIcon = sectionIcons[currentSection.id] || ClipboardList;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center">
                <Target className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-display text-lg font-bold text-foreground">
                  AI Opportunity Diagnostic
                </h1>
                <p className="text-xs text-muted-foreground">
                  SS&C Process Analysis Tool
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-medium text-foreground">{overallProgress}% Complete</p>
                <p className="text-xs text-muted-foreground">{answeredQuestions}/{totalQuestions} questions</p>
              </div>
              <div className="w-24">
                <Progress value={overallProgress} className="h-2" />
              </div>
            </div>
          </div>
          
          {/* Step Indicator */}
          <StepIndicator 
            currentStep={currentStep}
            completedSteps={completedSteps}
            onStepClick={goToStep}
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-3xl">
        <Card className="shadow-lg border-0 overflow-hidden">
          {/* Section Header */}
          <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5 border-b">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-primary/10">
                <SectionIcon className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <CardTitle className="text-xl font-display">
                    {currentSection.title}
                  </CardTitle>
                  {completedSteps.includes(currentStep) && (
                    <CheckCircle2 className="w-5 h-5 text-success" />
                  )}
                </div>
                <CardDescription className="text-base">
                  {currentSection.subtitle}
                </CardDescription>
                <p className="text-sm text-muted-foreground mt-2">
                  {currentSection.description}
                </p>
              </div>
            </div>
            
            {/* Question Progress within Section */}
            <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border/50">
              <span className="text-sm text-muted-foreground">
                Question {currentQuestionIndex + 1} of {currentQuestions.length}
              </span>
              <div className="flex-1">
                <Progress 
                  value={((currentQuestionIndex + 1) / currentQuestions.length) * 100} 
                  className="h-1.5"
                />
              </div>
            </div>
          </CardHeader>

          {/* Question Content */}
          <CardContent className="p-6 md:p-8">
            {currentQuestion && (
              <QuestionCard
                key={`${currentSection.id}-${currentQuestion.id}`}
                question={currentQuestion}
                value={currentAnswer}
                onChange={(value) => handleAnswerChange(currentQuestion.id, value)}
                onNext={goToNextQuestion}
                showIndicators={true}
                animationDirection={animationDirection}
              />
            )}
          </CardContent>

          {/* Navigation Footer */}
          <div className="px-6 md:px-8 py-4 bg-secondary/30 border-t flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={goToPrevQuestion}
              disabled={currentStep === 0 && currentQuestionIndex === 0}
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous
            </Button>

            <div className="flex gap-2">
              {/* Skip button for non-required questions */}
              {!currentQuestion?.required && !isCurrentAnswerValid && (
                <Button
                  variant="outline"
                  onClick={goToNextQuestion}
                >
                  Skip
                </Button>
              )}
              
              <Button
                onClick={goToNextQuestion}
                disabled={currentQuestion?.required && !isCurrentAnswerValid}
                className="gap-2"
              >
                {isLastQuestion ? (
                  <>
                    Complete Assessment
                    <CheckCircle2 className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    {currentQuestionIndex < currentQuestions.length - 1 ? 'Next Question' : 'Next Section'}
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </Button>
            </div>
          </div>
        </Card>

        {/* Quick Tips */}
        <div className="mt-6 p-4 rounded-xl bg-primary/5 border border-primary/10">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-primary">Tip:</span> Answer questions based on the current state of your process. 
            AI indicators will appear as you select options, showing potential opportunities in real-time.
          </p>
        </div>
      </main>
    </div>
  );
};

export default QuestionnaireWizard;
