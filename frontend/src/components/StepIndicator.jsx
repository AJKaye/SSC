import React from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { SECTIONS } from '@/data/questionnaireData';

export const StepIndicator = ({ currentStep, completedSteps, onStepClick }) => {
  const totalSteps = SECTIONS.length;
  const progressPercentage = ((currentStep) / (totalSteps - 1)) * 100;

  return (
    <div className="w-full">
      {/* Progress bar */}
      <div className="relative mb-8">
        <div className="h-1 bg-secondary rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-primary to-primary-light transition-all duration-500 ease-out"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
        
        {/* Step number indicators */}
        <div className="absolute -top-4 left-0 right-0 flex justify-between">
          {SECTIONS.map((section, index) => {
            const isCompleted = completedSteps.includes(index);
            const isCurrent = currentStep === index;
            const isAccessible = isCompleted || index <= Math.max(...completedSteps, 0) + 1;
            
            return (
              <button
                key={section.id}
                onClick={() => isAccessible && onStepClick(index)}
                disabled={!isAccessible}
                className={cn(
                  "relative flex items-center justify-center w-9 h-9 rounded-full text-sm font-semibold transition-all duration-300",
                  isCompleted && "bg-primary text-primary-foreground shadow-primary",
                  isCurrent && !isCompleted && "bg-primary text-primary-foreground shadow-primary-lg ring-4 ring-primary/20",
                  !isCompleted && !isCurrent && isAccessible && "bg-card border-2 border-border text-muted-foreground hover:border-primary/50",
                  !isAccessible && "bg-secondary text-muted-foreground/50 cursor-not-allowed"
                )}
                title={section.title}
              >
                {isCompleted ? (
                  <Check className="w-4 h-4" />
                ) : (
                  index + 1
                )}
                
                {/* Pulse animation for current step */}
                {isCurrent && (
                  <span className="absolute inset-0 rounded-full bg-primary/30 animate-ping" />
                )}
              </button>
            );
          })}
        </div>
      </div>
      
      {/* Section labels - desktop only */}
      <div className="hidden lg:flex justify-between mt-2">
        {SECTIONS.map((section, index) => {
          const isCurrent = currentStep === index;
          const isCompleted = completedSteps.includes(index);
          
          return (
            <div 
              key={section.id}
              className={cn(
                "text-xs font-medium text-center max-w-[100px] transition-colors duration-200",
                isCurrent ? "text-primary" : isCompleted ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {section.title}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StepIndicator;
