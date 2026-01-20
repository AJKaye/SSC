import React, { useState, useEffect, useCallback } from 'react';
import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import { LandingPage } from '@/components/LandingPage';
import { QuestionnaireWizard } from '@/components/QuestionnaireWizard';
import { ResultsDashboard } from '@/components/ResultsDashboard';
import { SavedAssessments } from '@/components/SavedAssessments';
import * as api from '@/services/api';

// Application states
const APP_STATES = {
  LANDING: 'landing',
  SAVED: 'saved',
  QUESTIONNAIRE: 'questionnaire',
  RESULTS: 'results'
};

function App() {
  const [appState, setAppState] = useState(APP_STATES.LANDING);
  const [session, setSession] = useState(null);
  const [currentAssessment, setCurrentAssessment] = useState(null);
  const [assessmentResults, setAssessmentResults] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize session on app load
  useEffect(() => {
    const initSession = async () => {
      try {
        const userSession = await api.initializeSession();
        setSession(userSession);
      } catch (error) {
        console.error('Failed to initialize session:', error);
        // Continue without session - will work in offline mode
      } finally {
        setIsLoading(false);
      }
    };
    initSession();
  }, []);

  const handleStartAssessment = useCallback(async () => {
    setCurrentAssessment(null);
    setAssessmentResults(null);
    setAppState(APP_STATES.QUESTIONNAIRE);
  }, []);

  const handleViewSaved = useCallback(() => {
    setAppState(APP_STATES.SAVED);
  }, []);

  const handleCompleteAssessment = useCallback(async (answers) => {
    // Calculate results from answers
    const results = calculateResults(answers);
    
    // Try to save to backend
    if (currentAssessment?.id) {
      try {
        await api.completeAssessment(currentAssessment.id, answers, results);
        toast.success('Assessment saved successfully');
      } catch (error) {
        console.error('Failed to save assessment:', error);
        toast.error('Failed to save to server, but results are available locally');
      }
    }
    
    setAssessmentResults({ answers, results });
    setAppState(APP_STATES.RESULTS);
  }, [currentAssessment]);

  const handleCreateAssessment = useCallback(async (processName, processDescription, department) => {
    if (session?.id) {
      try {
        const assessment = await api.createAssessment({
          session_id: session.id,
          process_name: processName,
          process_description: processDescription,
          department: department
        });
        setCurrentAssessment(assessment);
        return assessment;
      } catch (error) {
        console.error('Failed to create assessment:', error);
        toast.error('Failed to save assessment to server');
      }
    }
    return null;
  }, [session]);

  const handleResumeAssessment = useCallback(async (assessment) => {
    setCurrentAssessment(assessment);
    
    if (assessment.status === 'completed' && assessment.results) {
      setAssessmentResults({
        answers: assessment.answers,
        results: assessment.results
      });
      setAppState(APP_STATES.RESULTS);
    } else {
      setAssessmentResults(null);
      setAppState(APP_STATES.QUESTIONNAIRE);
    }
  }, []);

  const handleRestartAssessment = useCallback(() => {
    setCurrentAssessment(null);
    setAssessmentResults(null);
    setAppState(APP_STATES.LANDING);
  }, []);

  const handleExportPDF = useCallback(async () => {
    if (currentAssessment?.id) {
      try {
        await api.exportAssessmentPDF(currentAssessment.id);
        toast.success('PDF downloaded successfully');
      } catch (error) {
        console.error('Failed to export PDF:', error);
        toast.error('Failed to export PDF');
      }
    } else {
      toast.error('Please save assessment first to export PDF');
    }
  }, [currentAssessment]);

  const handleExportJSON = useCallback(async () => {
    if (currentAssessment?.id) {
      try {
        await api.exportAssessmentJSON(currentAssessment.id);
        toast.success('JSON downloaded successfully');
      } catch (error) {
        console.error('Failed to export JSON:', error);
        // Fallback to local export
        exportLocalJSON();
      }
    } else {
      exportLocalJSON();
    }
  }, [currentAssessment, assessmentResults]);

  const exportLocalJSON = useCallback(() => {
    if (!assessmentResults) return;
    
    const exportData = {
      processName: assessmentResults.answers?.intro?.processName || 'Assessment',
      generatedAt: new Date().toISOString(),
      ...assessmentResults
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const processName = assessmentResults.answers?.intro?.processName || 'Assessment';
    const safeName = processName.replace(/[^a-zA-Z0-9]/g, '_');
    a.download = `${safeName}_AI_Assessment_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('JSON downloaded successfully');
  }, [assessmentResults]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      {appState === APP_STATES.LANDING && (
        <LandingPage 
          onStart={handleStartAssessment}
          onViewSaved={handleViewSaved}
          hasSession={!!session}
        />
      )}
      
      {appState === APP_STATES.SAVED && (
        <SavedAssessments
          sessionId={session?.id}
          onBack={() => setAppState(APP_STATES.LANDING)}
          onResume={handleResumeAssessment}
          onStartNew={handleStartAssessment}
        />
      )}
      
      {appState === APP_STATES.QUESTIONNAIRE && (
        <QuestionnaireWizard 
          onComplete={handleCompleteAssessment}
          onCreateAssessment={handleCreateAssessment}
          existingAssessment={currentAssessment}
        />
      )}
      
      {appState === APP_STATES.RESULTS && assessmentResults && (
        <ResultsDashboard 
          answers={assessmentResults.answers}
          results={assessmentResults.results}
          assessmentId={currentAssessment?.id}
          onRestart={handleRestartAssessment}
          onExportPDF={handleExportPDF}
          onExportJSON={handleExportJSON}
        />
      )}
      
      <Toaster position="bottom-right" />
    </div>
  );
}

// Calculate results from answers
function calculateResults(answers) {
  const methodScores = {};
  const AI_METHODS = {
    REGRESSION: { id: 'regression', name: 'Regression Models', category: 'supervised', description: 'Linear/Polynomial regression for predicting continuous values', useCases: ['Sales forecasting', 'Price prediction', 'Demand planning'] },
    CLASSIFICATION: { id: 'classification', name: 'Classification Models', category: 'supervised', description: 'Random Forest, Logistic Regression for categorizing data', useCases: ['Fraud detection', 'Approval/Rejection', 'Customer churn'] },
    TIME_SERIES: { id: 'timeSeries', name: 'Time Series Forecasting', category: 'supervised', description: 'ARIMA, Prophet for sequential data prediction', useCases: ['Inventory forecasting', 'Revenue prediction', 'Trend analysis'] },
    CLUSTERING: { id: 'clustering', name: 'Clustering (K-Means)', category: 'unsupervised', description: 'Group similar items without predefined categories', useCases: ['Customer segmentation', 'Product grouping', 'Market analysis'] },
    ANOMALY_DETECTION: { id: 'anomalyDetection', name: 'Anomaly Detection', category: 'unsupervised', description: 'Isolation Forests for finding outliers and rare events', useCases: ['Fraud detection', 'Error identification', 'Quality control'] },
    NLP_EXTRACTION: { id: 'nlpExtraction', name: 'NLP / Text Extraction', category: 'generative', description: 'Extract structured data from unstructured documents', useCases: ['Contract analysis', 'Email parsing', 'Invoice processing'] },
    LLM_SUMMARIZATION: { id: 'llmSummarization', name: 'LLM Summarization', category: 'generative', description: 'Summarize long documents and extract key insights', useCases: ['Report summarization', 'Meeting notes', 'Research synthesis'] },
    RAG: { id: 'rag', name: 'RAG (Retrieval-Augmented Generation)', category: 'generative', description: 'Query knowledge bases using natural language', useCases: ['Knowledge search', 'FAQ automation', 'Support chatbots'] },
    GENERATIVE_CONTENT: { id: 'generativeContent', name: 'Generative AI Content', category: 'generative', description: 'Generate text, code, or creative content', useCases: ['Content creation', 'Code generation', 'Email drafting'] },
    COMPUTER_VISION: { id: 'computerVision', name: 'Computer Vision', category: 'supervised', description: 'Image and document analysis', useCases: ['Document scanning', 'Quality inspection', 'Image classification'] }
  };

  // Initialize scores
  Object.keys(AI_METHODS).forEach(key => {
    methodScores[key] = 0;
  });

  // Question indicator mappings (simplified)
  const indicatorMappings = {
    dataFoundation: {
      dataVolume: { substantial: ['REGRESSION', 'CLASSIFICATION', 'TIME_SERIES', 'CLUSTERING', 'ANOMALY_DETECTION'], large: ['REGRESSION', 'CLASSIFICATION', 'TIME_SERIES', 'CLUSTERING', 'ANOMALY_DETECTION', 'COMPUTER_VISION'], moderate: ['CLASSIFICATION', 'CLUSTERING'] },
      dataStructure: { structured: ['REGRESSION', 'CLASSIFICATION', 'CLUSTERING'], unstructuredText: ['NLP_EXTRACTION', 'LLM_SUMMARIZATION', 'RAG'], images: ['COMPUTER_VISION', 'NLP_EXTRACTION'], timeSeries: ['TIME_SERIES', 'ANOMALY_DETECTION'] },
      dataQuality: { excellent: ['REGRESSION', 'CLASSIFICATION', 'TIME_SERIES', 'CLUSTERING'], good: ['CLASSIFICATION', 'CLUSTERING', 'NLP_EXTRACTION'] }
    },
    supervised: {
      numericPrediction: { yes: ['REGRESSION', 'TIME_SERIES'], sometimes: ['REGRESSION'] },
      categorization: { binary: ['CLASSIFICATION'], multiclass: ['CLASSIFICATION'] },
      humanError: { high: ['CLASSIFICATION', 'REGRESSION', 'ANOMALY_DETECTION'], moderate: ['CLASSIFICATION'] },
      historicalOutcomes: { extensive: ['REGRESSION', 'CLASSIFICATION', 'TIME_SERIES'], some: ['CLASSIFICATION'] }
    },
    unsupervised: {
      segmentation: { yes: ['CLUSTERING'], explore: ['CLUSTERING'] },
      anomalyDetection: { critical: ['ANOMALY_DETECTION'], helpful: ['ANOMALY_DETECTION'] },
      dataExploration: { yes: ['CLUSTERING', 'ANOMALY_DETECTION'], somewhat: ['CLUSTERING'] }
    },
    generative: {
      documentProcessing: { extensive: ['NLP_EXTRACTION', 'LLM_SUMMARIZATION', 'RAG'], moderate: ['LLM_SUMMARIZATION', 'NLP_EXTRACTION'] },
      contentGeneration: { frequently: ['GENERATIVE_CONTENT'], occasionally: ['GENERATIVE_CONTENT', 'LLM_SUMMARIZATION'] },
      knowledgeQuerying: { yes: ['RAG'], maybe: ['RAG'] },
      complexReasoning: { yes: ['RAG', 'LLM_SUMMARIZATION'], sometimes: ['LLM_SUMMARIZATION'] }
    }
  };

  // Calculate scores
  Object.entries(indicatorMappings).forEach(([section, questions]) => {
    Object.entries(questions).forEach(([questionId, valueMap]) => {
      const answer = answers?.[section]?.[questionId];
      if (answer) {
        if (Array.isArray(answer)) {
          answer.forEach(val => {
            const indicators = valueMap[val] || [];
            indicators.forEach(ind => { methodScores[ind] = (methodScores[ind] || 0) + 1; });
          });
        } else {
          const indicators = valueMap[answer] || [];
          indicators.forEach(ind => { methodScores[ind] = (methodScores[ind] || 0) + 1; });
        }
      }
    });
  });

  // Get top recommendations
  const recommendations = Object.entries(methodScores)
    .filter(([_, score]) => score > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([methodId, score]) => ({
      ...AI_METHODS[methodId],
      id: methodId,
      score,
      use_cases: AI_METHODS[methodId]?.useCases || []
    }));

  // Calculate data readiness
  const volume = answers?.dataFoundation?.dataVolume;
  const quality = answers?.dataFoundation?.dataQuality;
  const structure = answers?.dataFoundation?.dataStructure || [];
  const volumeScores = { large: 100, substantial: 80, moderate: 50, minimal: 20 };
  const qualityScores = { excellent: 100, good: 75, fair: 50, poor: 25 };
  const volumeScore = volumeScores[volume] || 0;
  const qualityScore = qualityScores[quality] || 0;
  const structureScore = structure.length * 20;
  const dataReadinessScore = Math.min(100, Math.round((volumeScore + qualityScore + structureScore) / 3));

  // Calculate priority score
  const timeSpent = answers?.impact?.timeSpent || 0;
  const errorCost = answers?.impact?.errorCost;
  const scalability = answers?.impact?.scalability;
  const errorCostWeights = { critical: 5, high: 4, moderate: 3, low: 2 };
  const scalabilityWeights = { rapid: 5, moderate: 3, stable: 1 };
  const errorScore = errorCostWeights[errorCost] || 1;
  const scaleScore = scalabilityWeights[scalability] || 1;
  const priorityScore = Math.min(100, Math.round((timeSpent / 2) + (errorScore * 10) + (scaleScore * 8)));

  return {
    data_readiness_score: dataReadinessScore,
    priority_score: priorityScore,
    ai_opportunities_count: recommendations.length,
    recommendations,
    time_spent_hours: timeSpent,
    error_cost: errorCost,
    scalability
  };
}

export default App;
