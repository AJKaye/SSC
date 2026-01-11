import React, { useState } from 'react';
import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import { LandingPage } from '@/components/LandingPage';
import { QuestionnaireWizard } from '@/components/QuestionnaireWizard';
import { ResultsDashboard } from '@/components/ResultsDashboard';

// Application states
const APP_STATES = {
  LANDING: 'landing',
  QUESTIONNAIRE: 'questionnaire',
  RESULTS: 'results'
};

function App() {
  const [appState, setAppState] = useState(APP_STATES.LANDING);
  const [assessmentResults, setAssessmentResults] = useState(null);

  const handleStartAssessment = () => {
    setAppState(APP_STATES.QUESTIONNAIRE);
  };

  const handleCompleteAssessment = (answers) => {
    setAssessmentResults(answers);
    setAppState(APP_STATES.RESULTS);
  };

  const handleRestartAssessment = () => {
    setAssessmentResults(null);
    setAppState(APP_STATES.LANDING);
  };

  const handleExportReport = (data) => {
    console.log('Report exported:', data);
  };

  return (
    <div className="App">
      {appState === APP_STATES.LANDING && (
        <LandingPage onStart={handleStartAssessment} />
      )}
      
      {appState === APP_STATES.QUESTIONNAIRE && (
        <QuestionnaireWizard onComplete={handleCompleteAssessment} />
      )}
      
      {appState === APP_STATES.RESULTS && (
        <ResultsDashboard 
          answers={assessmentResults}
          onRestart={handleRestartAssessment}
          onExport={handleExportReport}
        />
      )}
      
      <Toaster position="bottom-right" />
    </div>
  );
}

export default App;
