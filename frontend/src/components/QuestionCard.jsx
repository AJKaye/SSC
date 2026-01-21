import React from 'react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Slider } from '@/components/ui/slider';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { AIIndicatorPanel } from '@/components/AIIndicator';
import { HelpCircle, CheckCircle2 } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export const QuestionCard = ({ 
  question, 
  value, 
  onChange, 
  onNext,
  showIndicators = true,
  animationDirection = 'right'
}) => {
  const getActiveIndicators = () => {
    if (!value || !question.options) return [];
    
    if (question.type === 'checkbox') {
      // For checkbox, gather indicators from all selected options
      return question.options
        .filter(opt => value.includes(opt.value))
        .flatMap(opt => opt.aiIndicators || []);
    } else {
      // For radio/select, find the selected option's indicators
      const selectedOption = question.options.find(opt => opt.value === value);
      return selectedOption?.aiIndicators || [];
    }
  };

  // Handle Enter key to go to next question (Shift+Enter for new line in textarea)
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey && onNext) {
      e.preventDefault();
      onNext();
    }
  };

  const activeIndicators = getActiveIndicators();
  const uniqueIndicators = [...new Set(activeIndicators)];

  const animationClass = animationDirection === 'right' ? 'animate-slide-in-right' : 'animate-slide-in-left';

  return (
    <div className={cn("space-y-6", animationClass)}>
      {/* Question Header */}
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <Label className="text-lg font-semibold text-foreground leading-relaxed">
              {question.question}
              {question.required && <span className="text-destructive ml-1">*</span>}
            </Label>
            {question.subtext && (
              <p className="text-sm text-muted-foreground mt-1">
                {question.subtext}
              </p>
            )}
          </div>
          {question.helpText && (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button className="p-1 text-muted-foreground hover:text-primary transition-colors">
                    <HelpCircle className="w-5 h-5" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="left" className="max-w-xs">
                  <p>{question.helpText}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}
        </div>
      </div>

      {/* Question Input */}
      <div className="space-y-4" onKeyDown={handleKeyDown}>
        {question.type === 'text' && (
          <Input
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder={question.placeholder}
            className="h-12 text-base"
            onKeyDown={handleKeyDown}
          />
        )}

        {question.type === 'textarea' && (
          <Textarea
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder={question.placeholder}
            className="min-h-[120px] text-base resize-none"
            onKeyDown={(e) => {
              // Allow Shift+Enter for new line, Enter alone goes to next
              if (e.key === 'Enter' && !e.shiftKey && onNext) {
                e.preventDefault();
                onNext();
              }
            }}
          />
        )}

        {question.type === 'select' && (
          <Select value={value || ''} onValueChange={onChange}>
            <SelectTrigger className="h-12 text-base">
              <SelectValue placeholder="Select an option..." />
            </SelectTrigger>
            <SelectContent>
              {question.options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}

        {question.type === 'radio' && (
          <RadioGroup value={value || ''} onValueChange={onChange} className="space-y-3">
            {question.options.map((option) => (
              <label
                key={option.value}
                className={cn(
                  "flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all duration-200",
                  value === option.value
                    ? "border-primary bg-primary/5 shadow-sm"
                    : "border-border bg-card hover:border-primary/30 hover:bg-primary/5"
                )}
              >
                <RadioGroupItem value={option.value} className="mt-1" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-foreground">{option.label}</span>
                    {value === option.value && (
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                    )}
                  </div>
                  {option.description && (
                    <p className="text-sm text-muted-foreground mt-1">
                      {option.description}
                    </p>
                  )}
                </div>
              </label>
            ))}
          </RadioGroup>
        )}

        {question.type === 'checkbox' && (
          <div className="space-y-3">
            {question.options.map((option) => {
              const isChecked = value?.includes(option.value);
              return (
                <label
                  key={option.value}
                  className={cn(
                    "flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all duration-200",
                    isChecked
                      ? "border-primary bg-primary/5 shadow-sm"
                      : "border-border bg-card hover:border-primary/30 hover:bg-primary/5"
                  )}
                >
                  <Checkbox
                    checked={isChecked}
                    onCheckedChange={(checked) => {
                      const currentValues = value || [];
                      if (checked) {
                        onChange([...currentValues, option.value]);
                      } else {
                        onChange(currentValues.filter(v => v !== option.value));
                      }
                    }}
                    className="mt-1"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-foreground">{option.label}</span>
                      {isChecked && (
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                      )}
                    </div>
                    {option.description && (
                      <p className="text-sm text-muted-foreground mt-1">
                        {option.description}
                      </p>
                    )}
                  </div>
                </label>
              );
            })}
          </div>
        )}

        {question.type === 'slider' && (
          <div className="space-y-6 pt-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{question.min} {question.unit}</span>
              <span className="text-2xl font-bold text-primary">
                {value || question.defaultValue} <span className="text-base font-normal text-muted-foreground">{question.unit}</span>
              </span>
              <span className="text-sm text-muted-foreground">{question.max}+ {question.unit}</span>
            </div>
            <Slider
              value={[value || question.defaultValue]}
              onValueChange={([val]) => onChange(val)}
              min={question.min}
              max={question.max}
              step={question.step}
              className="py-4"
            />
          </div>
        )}
      </div>

      {/* AI Indicators */}
      {showIndicators && uniqueIndicators.length > 0 && (
        <AIIndicatorPanel indicators={uniqueIndicators} />
      )}
    </div>
  );
};

export default QuestionCard;
