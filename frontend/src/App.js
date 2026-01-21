import React, { useState, useEffect, useCallback } from 'react';
import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import { LandingPage } from '@/components/LandingPage';
import { QuestionnaireWizard } from '@/components/QuestionnaireWizard';
import { ResultsDashboard } from '@/components/ResultsDashboard';
import { SavedAssessments } from '@/components/SavedAssessments';
import * as api from '@/services/api';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';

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

  // Local PDF generation function
  const exportLocalPDF = useCallback(() => {
    if (!assessmentResults) return;
    
    const { answers, results } = assessmentResults;
    const processName = answers?.intro?.processName || 'Assessment';
    const doc = new jsPDF();
    
    // Colors
    const primaryColor = [0, 119, 200]; // SS&C Blue
    const darkColor = [26, 54, 93];
    
    // Title
    doc.setFontSize(24);
    doc.setTextColor(...primaryColor);
    doc.text('AI Opportunity Assessment Report', 20, 25);
    
    // Subtitle
    doc.setFontSize(12);
    doc.setTextColor(100, 100, 100);
    doc.text('SS&C Technologies - AI Diagnostic Tool', 20, 33);
    
    // Process Info
    doc.setFontSize(16);
    doc.setTextColor(...darkColor);
    doc.text(`Process: ${processName}`, 20, 50);
    
    if (answers?.intro?.processDescription) {
      doc.setFontSize(10);
      doc.setTextColor(80, 80, 80);
      const desc = doc.splitTextToSize(answers.intro.processDescription, 170);
      doc.text(desc, 20, 58);
    }
    
    // Date
    doc.setFontSize(10);
    doc.text(`Assessment Date: ${new Date().toLocaleDateString()}`, 20, 75);
    
    // Summary Section
    doc.setFontSize(14);
    doc.setTextColor(...primaryColor);
    doc.text('Executive Summary', 20, 90);
    
    // Scores Table
    const scoresData = [
      ['Metric', 'Score', 'Rating'],
      ['Data Readiness', `${results?.data_readiness_score || 0}/100`, getScoreRating(results?.data_readiness_score || 0)],
      ['Implementation Priority', `${results?.priority_score || 0}/100`, getScoreRating(results?.priority_score || 0)],
      ['AI Opportunities', `${results?.ai_opportunities_count || 0}`, '-']
    ];
    
    doc.autoTable({
      startY: 95,
      head: [scoresData[0]],
      body: scoresData.slice(1),
      theme: 'grid',
      headStyles: { fillColor: primaryColor, textColor: 255 },
      styles: { fontSize: 10 },
      margin: { left: 20 }
    });
    
    // Recommendations
    const recommendations = results?.recommendations || [];
    if (recommendations.length > 0) {
      const finalY = doc.lastAutoTable.finalY + 15;
      doc.setFontSize(14);
      doc.setTextColor(...primaryColor);
      doc.text('Top AI Recommendations', 20, finalY);
      
      const recData = recommendations.slice(0, 5).map((rec, i) => [
        `${i + 1}`,
        rec.name || 'Unknown',
        rec.category || 'general',
        `${rec.score || 0}`
      ]);
      
      doc.autoTable({
        startY: finalY + 5,
        head: [['#', 'Method', 'Category', 'Score']],
        body: recData,
        theme: 'striped',
        headStyles: { fillColor: primaryColor, textColor: 255 },
        styles: { fontSize: 9 },
        margin: { left: 20 }
      });
    }
    
    // Footer
    const pageHeight = doc.internal.pageSize.height;
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text('Generated by SS&C AI Diagnostic Tool', 20, pageHeight - 15);
    doc.text(`Report generated on: ${new Date().toISOString()}`, 20, pageHeight - 10);
    
    // Save
    const safeName = processName.replace(/[^a-zA-Z0-9]/g, '_');
    doc.save(`${safeName}_AI_Assessment_${new Date().toISOString().split('T')[0]}.pdf`);
    toast.success('PDF downloaded successfully');
  }, [assessmentResults]);

  const handleExportPDF = useCallback(async () => {
    if (currentAssessment?.id) {
      try {
        await api.exportAssessmentPDF(currentAssessment.id);
        toast.success('PDF downloaded successfully');
      } catch (error) {
        console.error('Failed to export PDF from server, using local:', error);
        exportLocalPDF();
      }
    } else {
      exportLocalPDF();
    }
  }, [currentAssessment, exportLocalPDF]);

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

  const handleExportJSON = useCallback(async () => {
    if (currentAssessment?.id) {
      try {
        await api.exportAssessmentJSON(currentAssessment.id);
        toast.success('JSON downloaded successfully');
      } catch (error) {
        console.error('Failed to export JSON from server, using local:', error);
        exportLocalJSON();
      }
    } else {
      exportLocalJSON();
    }
  }, [currentAssessment, exportLocalJSON]);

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

// Helper function for score rating
function getScoreRating(score) {
  if (score >= 80) return 'Excellent';
  if (score >= 60) return 'Good';
  if (score >= 40) return 'Fair';
  if (score >= 20) return 'Needs Improvement';
  return 'Low';
}

// Calculate results from answers
function calculateResults(answers) {
  const methodScores = {};
  const AI_METHODS = {
    // Supervised Learning
    REGRESSION: { id: 'regression', name: 'Regression Models', category: 'supervised', description: 'Linear/Polynomial regression for predicting continuous numerical values', useCases: ['Sales forecasting', 'Price prediction', 'Demand planning', 'Risk scoring'] },
    CLASSIFICATION: { id: 'classification', name: 'Classification Models', category: 'supervised', description: 'Random Forest, Logistic Regression, SVM for categorizing data into discrete classes', useCases: ['Fraud detection', 'Approval/Rejection', 'Customer churn', 'Sentiment analysis'] },
    TIME_SERIES: { id: 'timeSeries', name: 'Time Series Forecasting', category: 'supervised', description: 'ARIMA, Prophet, LSTM for sequential data prediction over time', useCases: ['Inventory forecasting', 'Revenue prediction', 'Trend analysis', 'Capacity planning'] },
    COMPUTER_VISION: { id: 'computerVision', name: 'Computer Vision', category: 'supervised', description: 'CNN, object detection, OCR for image and video analysis', useCases: ['Document scanning', 'Quality inspection', 'Image classification', 'Facial recognition'] },
    ENSEMBLE: { id: 'ensemble', name: 'Ensemble Learning', category: 'supervised', description: 'XGBoost, Random Forest, Stacking - combining multiple models for better accuracy', useCases: ['Complex predictions', 'Competition-winning models', 'Risk assessment', 'Credit scoring'] },
    
    // Unsupervised Learning
    CLUSTERING: { id: 'clustering', name: 'Clustering', category: 'unsupervised', description: 'K-Means, DBSCAN, Hierarchical clustering to group similar items', useCases: ['Customer segmentation', 'Product grouping', 'Market analysis', 'Behavior patterns'] },
    ANOMALY_DETECTION: { id: 'anomalyDetection', name: 'Anomaly Detection', category: 'unsupervised', description: 'Isolation Forests, Autoencoders for finding outliers and rare events', useCases: ['Fraud detection', 'Error identification', 'Quality control', 'Security monitoring'] },
    DIMENSIONALITY_REDUCTION: { id: 'dimensionalityReduction', name: 'Dimensionality Reduction', category: 'unsupervised', description: 'PCA, t-SNE, UMAP for reducing feature complexity and visualization', useCases: ['Feature engineering', 'Data visualization', 'Noise reduction', 'Compression'] },
    
    // Generative AI / NLP
    NLP: { id: 'nlp', name: 'Natural Language Processing', category: 'generative', description: 'Text analysis, entity extraction, sentiment analysis, language understanding', useCases: ['Contract analysis', 'Email parsing', 'Chatbots', 'Document classification'] },
    GENERATIVE_AI: { id: 'generativeAI', name: 'Generative AI (LLMs)', category: 'generative', description: 'GPT, Claude, Gemini for text generation, summarization, and reasoning', useCases: ['Content creation', 'Code generation', 'Summarization', 'Question answering'] },
    RAG: { id: 'rag', name: 'RAG (Retrieval-Augmented Generation)', category: 'generative', description: 'Combine LLMs with knowledge bases for accurate, grounded responses', useCases: ['Enterprise search', 'FAQ automation', 'Support chatbots', 'Knowledge management'] },
    
    // Specialized Methods
    RECOMMENDATION: { id: 'recommendation', name: 'Recommendation Systems', category: 'specialized', description: 'Collaborative filtering, content-based filtering for personalized suggestions', useCases: ['Product recommendations', 'Content personalization', 'Next best action', 'Cross-selling'] },
    REINFORCEMENT: { id: 'reinforcement', name: 'Reinforcement Learning', category: 'specialized', description: 'Q-Learning, Policy Gradients for learning optimal actions through trial and error', useCases: ['Process optimization', 'Dynamic pricing', 'Resource allocation', 'Robotics control'] },
    GRAPH_LEARNING: { id: 'graphLearning', name: 'Graph Learning', category: 'specialized', description: 'GNN, Knowledge Graphs for analyzing relationships and network structures', useCases: ['Fraud networks', 'Social analysis', 'Supply chain', 'Knowledge representation'] },
    OPTIMIZATION: { id: 'optimization', name: 'Optimization Models', category: 'specialized', description: 'Linear programming, genetic algorithms, constraint optimization', useCases: ['Route optimization', 'Resource scheduling', 'Portfolio optimization', 'Inventory management'] }
  };

  // Initialize scores
  Object.keys(AI_METHODS).forEach(key => {
    methodScores[key] = 0;
  });

  // Question indicator mappings for all 7 sections
  const indicatorMappings = {
    dataFoundation: {
      dataVolume: { 
        minimal: ['GENERATIVE_AI'],
        moderate: ['CLASSIFICATION', 'CLUSTERING', 'NLP'], 
        substantial: ['REGRESSION', 'CLASSIFICATION', 'TIME_SERIES', 'CLUSTERING', 'ANOMALY_DETECTION', 'ENSEMBLE', 'RECOMMENDATION'], 
        large: ['REGRESSION', 'CLASSIFICATION', 'TIME_SERIES', 'CLUSTERING', 'ANOMALY_DETECTION', 'COMPUTER_VISION', 'ENSEMBLE', 'DIMENSIONALITY_REDUCTION', 'REINFORCEMENT'] 
      },
      dataStructure: { 
        structured: ['REGRESSION', 'CLASSIFICATION', 'CLUSTERING', 'ENSEMBLE', 'OPTIMIZATION'], 
        unstructuredText: ['NLP', 'GENERATIVE_AI', 'RAG'], 
        semiStructured: ['CLASSIFICATION', 'NLP', 'ANOMALY_DETECTION'],
        images: ['COMPUTER_VISION', 'NLP'], 
        timeSeries: ['TIME_SERIES', 'ANOMALY_DETECTION', 'REINFORCEMENT'],
        graph: ['GRAPH_LEARNING', 'RECOMMENDATION'],
        highDimensional: ['DIMENSIONALITY_REDUCTION', 'ENSEMBLE']
      },
      dataFrequency: {
        realtime: ['ANOMALY_DETECTION', 'REINFORCEMENT', 'TIME_SERIES'],
        daily: ['REGRESSION', 'CLASSIFICATION', 'TIME_SERIES', 'RECOMMENDATION'],
        weekly: ['REGRESSION', 'CLUSTERING', 'OPTIMIZATION'],
        adhoc: ['GENERATIVE_AI', 'RAG', 'NLP']
      },
      dataQuality: { 
        excellent: ['REGRESSION', 'CLASSIFICATION', 'TIME_SERIES', 'CLUSTERING', 'ENSEMBLE'], 
        good: ['CLASSIFICATION', 'CLUSTERING', 'NLP', 'ANOMALY_DETECTION'],
        fair: ['GENERATIVE_AI', 'RAG', 'DIMENSIONALITY_REDUCTION']
      }
    },
    supervised: {
      numericPrediction: { yes: ['REGRESSION', 'TIME_SERIES', 'ENSEMBLE'], sometimes: ['REGRESSION'] },
      categorization: { binary: ['CLASSIFICATION', 'ENSEMBLE'], multiclass: ['CLASSIFICATION', 'ENSEMBLE'] },
      imageAnalysis: { extensive: ['COMPUTER_VISION'], moderate: ['COMPUTER_VISION', 'NLP'] },
      humanError: { high: ['CLASSIFICATION', 'REGRESSION', 'ANOMALY_DETECTION', 'ENSEMBLE'], moderate: ['CLASSIFICATION', 'ENSEMBLE'] },
      historicalOutcomes: { extensive: ['REGRESSION', 'CLASSIFICATION', 'TIME_SERIES', 'ENSEMBLE'], some: ['CLASSIFICATION', 'ENSEMBLE'], none: ['CLUSTERING', 'GENERATIVE_AI', 'DIMENSIONALITY_REDUCTION'] }
    },
    unsupervised: {
      segmentation: { yes: ['CLUSTERING', 'DIMENSIONALITY_REDUCTION'], explore: ['CLUSTERING'] },
      anomalyDetection: { critical: ['ANOMALY_DETECTION', 'GRAPH_LEARNING'], helpful: ['ANOMALY_DETECTION'] },
      featureComplexity: { yes: ['DIMENSIONALITY_REDUCTION', 'ENSEMBLE'], moderate: ['DIMENSIONALITY_REDUCTION'] },
      dataExploration: { yes: ['CLUSTERING', 'DIMENSIONALITY_REDUCTION', 'GRAPH_LEARNING'], somewhat: ['CLUSTERING', 'DIMENSIONALITY_REDUCTION'] }
    },
    generative: {
      documentProcessing: { extensive: ['NLP', 'GENERATIVE_AI', 'RAG'], moderate: ['NLP', 'GENERATIVE_AI'] },
      contentGeneration: { frequently: ['GENERATIVE_AI'], occasionally: ['GENERATIVE_AI', 'NLP'] },
      knowledgeQuerying: { yes: ['RAG', 'NLP'], maybe: ['RAG'] },
      sentimentAnalysis: { yes: ['NLP', 'CLASSIFICATION'], sometimes: ['NLP'] }
    },
    specialized: {
      personalization: { core: ['RECOMMENDATION', 'GRAPH_LEARNING'], helpful: ['RECOMMENDATION'] },
      optimization: { yes: ['OPTIMIZATION', 'REINFORCEMENT'], sometimes: ['OPTIMIZATION'] },
      dynamicDecisions: { yes: ['REINFORCEMENT', 'OPTIMIZATION'], somewhat: ['REINFORCEMENT'] },
      networkAnalysis: { yes: ['GRAPH_LEARNING', 'RECOMMENDATION'], sometimes: ['GRAPH_LEARNING'] },
      multipleModels: { yes: ['ENSEMBLE'], maybe: ['ENSEMBLE'] }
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
    .slice(0, 8)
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
