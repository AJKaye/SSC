// AI Diagnostic Questionnaire Data Structure
// This contains all questions, options, and AI indicator mappings

export const AI_METHODS = {
  REGRESSION: {
    id: 'regression',
    name: 'Regression Models',
    category: 'supervised',
    description: 'Linear/Polynomial regression for predicting continuous values',
    icon: 'TrendingUp',
    useCases: ['Sales forecasting', 'Price prediction', 'Demand planning']
  },
  CLASSIFICATION: {
    id: 'classification',
    name: 'Classification Models',
    category: 'supervised',
    description: 'Random Forest, Logistic Regression for categorizing data',
    icon: 'GitBranch',
    useCases: ['Fraud detection', 'Approval/Rejection', 'Customer churn']
  },
  TIME_SERIES: {
    id: 'timeSeries',
    name: 'Time Series Forecasting',
    category: 'supervised',
    description: 'ARIMA, Prophet for sequential data prediction',
    icon: 'Activity',
    useCases: ['Inventory forecasting', 'Revenue prediction', 'Trend analysis']
  },
  CLUSTERING: {
    id: 'clustering',
    name: 'Clustering (K-Means)',
    category: 'unsupervised',
    description: 'Group similar items without predefined categories',
    icon: 'Circle',
    useCases: ['Customer segmentation', 'Product grouping', 'Market analysis']
  },
  ANOMALY_DETECTION: {
    id: 'anomalyDetection',
    name: 'Anomaly Detection',
    category: 'unsupervised',
    description: 'Isolation Forests for finding outliers and rare events',
    icon: 'AlertTriangle',
    useCases: ['Fraud detection', 'Error identification', 'Quality control']
  },
  NLP_EXTRACTION: {
    id: 'nlpExtraction',
    name: 'NLP / Text Extraction',
    category: 'generative',
    description: 'Extract structured data from unstructured documents',
    icon: 'FileText',
    useCases: ['Contract analysis', 'Email parsing', 'Invoice processing']
  },
  LLM_SUMMARIZATION: {
    id: 'llmSummarization',
    name: 'LLM Summarization',
    category: 'generative',
    description: 'Summarize long documents and extract key insights',
    icon: 'BookOpen',
    useCases: ['Report summarization', 'Meeting notes', 'Research synthesis']
  },
  RAG: {
    id: 'rag',
    name: 'RAG (Retrieval-Augmented Generation)',
    category: 'generative',
    description: 'Query knowledge bases using natural language',
    icon: 'Search',
    useCases: ['Knowledge search', 'FAQ automation', 'Support chatbots']
  },
  GENERATIVE_CONTENT: {
    id: 'generativeContent',
    name: 'Generative AI Content',
    category: 'generative',
    description: 'Generate text, code, or creative content',
    icon: 'Sparkles',
    useCases: ['Content creation', 'Code generation', 'Email drafting']
  },
  COMPUTER_VISION: {
    id: 'computerVision',
    name: 'Computer Vision',
    category: 'supervised',
    description: 'Image and document analysis',
    icon: 'Eye',
    useCases: ['Document scanning', 'Quality inspection', 'Image classification']
  }
};

export const SECTIONS = [
  {
    id: 'intro',
    title: 'Process Overview',
    subtitle: 'Let\'s start by understanding your business process',
    icon: 'ClipboardList',
    description: 'Provide basic information about the process you want to analyze for AI opportunities.'
  },
  {
    id: 'dataFoundation',
    title: 'Data Availability & Quality',
    subtitle: 'The Foundation for AI',
    icon: 'Database',
    description: 'Understanding your data landscape is crucial to determine AI feasibility and the right approach.'
  },
  {
    id: 'supervised',
    title: 'Decision Making & Prediction',
    subtitle: 'Supervised Learning Opportunities',
    icon: 'Target',
    description: 'Identify processes that involve predictions, classifications, or forecasting.'
  },
  {
    id: 'unsupervised',
    title: 'Pattern Recognition',
    subtitle: 'Unsupervised Learning Opportunities',
    icon: 'Layers',
    description: 'Discover hidden patterns, segments, and anomalies in your data.'
  },
  {
    id: 'generative',
    title: 'Content & Reasoning',
    subtitle: 'Generative AI & LLM Opportunities',
    icon: 'Sparkles',
    description: 'Explore how Large Language Models can transform document processing and content generation.'
  },
  {
    id: 'impact',
    title: 'Impact Assessment',
    subtitle: 'Prioritization Framework',
    icon: 'BarChart3',
    description: 'Evaluate the potential impact and priority of implementing AI solutions.'
  }
];

export const QUESTIONS = {
  intro: [
    {
      id: 'processName',
      type: 'text',
      question: 'What is the name of the business process you want to analyze?',
      placeholder: 'e.g., Invoice Processing, Customer Onboarding, Order Fulfillment',
      helpText: 'This will be used to name your assessment report.',
      required: true
    },
    {
      id: 'processDescription',
      type: 'textarea',
      question: 'Briefly describe this process and its main objectives.',
      placeholder: 'Describe what this process does, who uses it, and what its goals are...',
      helpText: 'Help us understand the context of your workflow.',
      required: true
    },
    {
      id: 'processDepartment',
      type: 'select',
      question: 'Which department primarily owns this process?',
      options: [
        { value: 'finance', label: 'Finance & Accounting' },
        { value: 'operations', label: 'Operations' },
        { value: 'sales', label: 'Sales & Marketing' },
        { value: 'hr', label: 'Human Resources' },
        { value: 'it', label: 'IT & Technology' },
        { value: 'legal', label: 'Legal & Compliance' },
        { value: 'customerService', label: 'Customer Service' },
        { value: 'supply', label: 'Supply Chain' },
        { value: 'other', label: 'Other' }
      ],
      required: true
    }
  ],
  
  dataFoundation: [
    {
      id: 'dataVolume',
      type: 'radio',
      question: 'What is the approximate volume of historical data available for this process?',
      options: [
        { 
          value: 'minimal', 
          label: 'Minimal (< 1,000 records)',
          description: 'Limited historical data, mostly manual tracking',
          aiIndicators: []
        },
        { 
          value: 'moderate', 
          label: 'Moderate (1,000 - 100,000 records)',
          description: 'Reasonable dataset, suitable for basic ML',
          aiIndicators: ['CLASSIFICATION', 'CLUSTERING']
        },
        { 
          value: 'substantial', 
          label: 'Substantial (100,000 - 1M records)',
          description: 'Good foundation for most ML approaches',
          aiIndicators: ['REGRESSION', 'CLASSIFICATION', 'TIME_SERIES', 'CLUSTERING', 'ANOMALY_DETECTION']
        },
        { 
          value: 'large', 
          label: 'Large (> 1M records)',
          description: 'Enterprise-scale data, excellent for deep learning',
          aiIndicators: ['REGRESSION', 'CLASSIFICATION', 'TIME_SERIES', 'CLUSTERING', 'ANOMALY_DETECTION', 'COMPUTER_VISION']
        }
      ],
      helpText: 'Higher data volumes generally enable more sophisticated AI models.'
    },
    {
      id: 'dataStructure',
      type: 'checkbox',
      question: 'What types of data does this process generate or consume?',
      options: [
        { 
          value: 'structured', 
          label: 'Structured Data (SQL databases, spreadsheets)',
          description: 'Organized data in rows and columns',
          aiIndicators: ['REGRESSION', 'CLASSIFICATION', 'CLUSTERING']
        },
        { 
          value: 'unstructuredText', 
          label: 'Unstructured Text (PDFs, emails, documents)',
          description: 'Free-form text that needs parsing',
          aiIndicators: ['NLP_EXTRACTION', 'LLM_SUMMARIZATION', 'RAG']
        },
        { 
          value: 'semiStructured', 
          label: 'Semi-structured (JSON, XML, logs)',
          description: 'Formatted but flexible data',
          aiIndicators: ['CLASSIFICATION', 'NLP_EXTRACTION']
        },
        { 
          value: 'images', 
          label: 'Images or Scanned Documents',
          description: 'Visual data requiring OCR or analysis',
          aiIndicators: ['COMPUTER_VISION', 'NLP_EXTRACTION']
        },
        { 
          value: 'timeSeries', 
          label: 'Time-stamped/Sequential Data',
          description: 'Data with temporal patterns',
          aiIndicators: ['TIME_SERIES', 'ANOMALY_DETECTION']
        }
      ],
      helpText: 'Select all that apply. Different data types suggest different AI approaches.'
    },
    {
      id: 'dataFrequency',
      type: 'radio',
      question: 'How frequently is data updated or generated?',
      options: [
        { 
          value: 'realtime', 
          label: 'Real-time / Streaming',
          description: 'Continuous data flow requiring immediate processing',
          aiIndicators: ['ANOMALY_DETECTION', 'CLASSIFICATION']
        },
        { 
          value: 'daily', 
          label: 'Daily Batch',
          description: 'Data processed once per day',
          aiIndicators: ['REGRESSION', 'CLASSIFICATION', 'TIME_SERIES']
        },
        { 
          value: 'weekly', 
          label: 'Weekly or Monthly',
          description: 'Periodic data updates',
          aiIndicators: ['REGRESSION', 'CLUSTERING']
        },
        { 
          value: 'adhoc', 
          label: 'Ad-hoc / Irregular',
          description: 'No predictable schedule',
          aiIndicators: ['LLM_SUMMARIZATION', 'RAG']
        }
      ],
      helpText: 'Data frequency impacts model retraining needs and solution architecture.'
    },
    {
      id: 'dataQuality',
      type: 'radio',
      question: 'How would you rate the overall quality and completeness of your data?',
      options: [
        { 
          value: 'excellent', 
          label: 'Excellent - Clean, complete, well-documented',
          description: 'Ready for AI implementation',
          aiIndicators: ['REGRESSION', 'CLASSIFICATION', 'TIME_SERIES', 'CLUSTERING']
        },
        { 
          value: 'good', 
          label: 'Good - Minor gaps, occasional errors',
          description: 'May need some preprocessing',
          aiIndicators: ['CLASSIFICATION', 'CLUSTERING', 'NLP_EXTRACTION']
        },
        { 
          value: 'fair', 
          label: 'Fair - Significant gaps, needs cleaning',
          description: 'Requires data preparation effort',
          aiIndicators: ['LLM_SUMMARIZATION', 'RAG']
        },
        { 
          value: 'poor', 
          label: 'Poor - Inconsistent, unreliable',
          description: 'Data quality improvement needed first',
          aiIndicators: []
        }
      ],
      helpText: 'Data quality directly affects AI model accuracy and reliability.'
    }
  ],

  supervised: [
    {
      id: 'numericPrediction',
      type: 'radio',
      question: 'Does this process involve predicting a specific number or quantity?',
      subtext: 'Examples: forecasting sales figures, estimating costs, predicting inventory needs',
      options: [
        { 
          value: 'yes', 
          label: 'Yes - We need to predict specific values',
          description: 'There\'s a clear numerical outcome we want to forecast',
          aiIndicators: ['REGRESSION', 'TIME_SERIES']
        },
        { 
          value: 'sometimes', 
          label: 'Sometimes - Occasionally need estimates',
          description: 'Predictions help but aren\'t the main focus',
          aiIndicators: ['REGRESSION']
        },
        { 
          value: 'no', 
          label: 'No - Not applicable to this process',
          description: 'Process doesn\'t involve numerical predictions',
          aiIndicators: []
        }
      ],
      helpText: 'Numeric predictions are ideal for regression and time series models.'
    },
    {
      id: 'categorization',
      type: 'radio',
      question: 'Does the process involve categorizing or classifying items into distinct groups?',
      subtext: 'Examples: Approve/Reject decisions, Fraud/Legitimate, High/Medium/Low priority',
      options: [
        { 
          value: 'binary', 
          label: 'Yes - Binary decisions (Yes/No, Accept/Reject)',
          description: 'Two-choice classification',
          aiIndicators: ['CLASSIFICATION']
        },
        { 
          value: 'multiclass', 
          label: 'Yes - Multiple categories',
          description: 'Three or more possible classifications',
          aiIndicators: ['CLASSIFICATION']
        },
        { 
          value: 'no', 
          label: 'No - No categorization needed',
          description: 'Process doesn\'t involve classification',
          aiIndicators: []
        }
      ],
      helpText: 'Classification models can automate decision-making with high accuracy.'
    },
    {
      id: 'humanError',
      type: 'radio',
      question: 'Is there a high degree of human error in repetitive calculations or decisions?',
      options: [
        { 
          value: 'high', 
          label: 'High - Frequent errors causing rework',
          description: 'Manual processes lead to many mistakes',
          aiIndicators: ['CLASSIFICATION', 'REGRESSION', 'ANOMALY_DETECTION']
        },
        { 
          value: 'moderate', 
          label: 'Moderate - Occasional errors',
          description: 'Some mistakes but manageable',
          aiIndicators: ['CLASSIFICATION']
        },
        { 
          value: 'low', 
          label: 'Low - Errors are rare',
          description: 'Process is well-controlled',
          aiIndicators: []
        }
      ],
      helpText: 'High error rates indicate strong potential for AI-driven automation.'
    },
    {
      id: 'historicalOutcomes',
      type: 'radio',
      question: 'Do you have labeled historical data showing past outcomes or decisions?',
      subtext: 'Examples: Past approvals/rejections, actual vs predicted values, known fraud cases',
      options: [
        { 
          value: 'extensive', 
          label: 'Yes - Extensive labeled data available',
          description: 'We track outcomes systematically',
          aiIndicators: ['REGRESSION', 'CLASSIFICATION', 'TIME_SERIES']
        },
        { 
          value: 'some', 
          label: 'Partial - Some historical data exists',
          description: 'Limited but usable training data',
          aiIndicators: ['CLASSIFICATION']
        },
        { 
          value: 'none', 
          label: 'No - Outcomes not tracked',
          description: 'Would need to start collecting',
          aiIndicators: ['CLUSTERING', 'LLM_SUMMARIZATION']
        }
      ],
      helpText: 'Labeled data is essential for supervised learning models.'
    }
  ],

  unsupervised: [
    {
      id: 'segmentation',
      type: 'radio',
      question: 'Do you need to group customers, products, or other entities without predefined categories?',
      subtext: 'Discovering natural groupings rather than forcing items into existing buckets',
      options: [
        { 
          value: 'yes', 
          label: 'Yes - We need to discover natural segments',
          description: 'Want to find hidden groupings in our data',
          aiIndicators: ['CLUSTERING']
        },
        { 
          value: 'explore', 
          label: 'Maybe - Would like to explore',
          description: 'Open to discovering segments we haven\'t considered',
          aiIndicators: ['CLUSTERING']
        },
        { 
          value: 'no', 
          label: 'No - We have defined categories',
          description: 'Our groupings are already established',
          aiIndicators: []
        }
      ],
      helpText: 'Clustering can reveal customer segments, product categories, or behavioral patterns.'
    },
    {
      id: 'anomalyDetection',
      type: 'radio',
      question: 'Is finding rare events or outliers (needles in a haystack) a key challenge?',
      subtext: 'Examples: Fraud detection, error identification, unusual transactions',
      options: [
        { 
          value: 'critical', 
          label: 'Yes - Critical to our process',
          description: 'Missing anomalies has serious consequences',
          aiIndicators: ['ANOMALY_DETECTION']
        },
        { 
          value: 'helpful', 
          label: 'Helpful but not critical',
          description: 'Would improve process but not essential',
          aiIndicators: ['ANOMALY_DETECTION']
        },
        { 
          value: 'no', 
          label: 'No - Not a concern',
          description: 'Anomalies aren\'t relevant to this process',
          aiIndicators: []
        }
      ],
      helpText: 'Anomaly detection excels at finding rare events in large datasets.'
    },
    {
      id: 'dataExploration',
      type: 'radio',
      question: 'Would visualizing relationships and patterns in your data provide business value?',
      options: [
        { 
          value: 'yes', 
          label: 'Yes - Need better data insights',
          description: 'Understanding patterns would drive decisions',
          aiIndicators: ['CLUSTERING', 'ANOMALY_DETECTION']
        },
        { 
          value: 'somewhat', 
          label: 'Somewhat - Nice to have',
          description: 'Could be useful for reporting',
          aiIndicators: ['CLUSTERING']
        },
        { 
          value: 'no', 
          label: 'No - Data is well understood',
          description: 'We have good visibility already',
          aiIndicators: []
        }
      ],
      helpText: 'Unsupervised learning can uncover non-obvious relationships.'
    }
  ],

  generative: [
    {
      id: 'documentProcessing',
      type: 'radio',
      question: 'Does the workflow involve reading, summarizing, or extracting data from long documents?',
      subtext: 'Examples: Contracts, legal documents, research papers, customer emails',
      options: [
        { 
          value: 'extensive', 
          label: 'Yes - Document processing is core to the workflow',
          description: 'Heavy reliance on document analysis',
          aiIndicators: ['NLP_EXTRACTION', 'LLM_SUMMARIZATION', 'RAG']
        },
        { 
          value: 'moderate', 
          label: 'Moderate - Some document review required',
          description: 'Documents are part of the process',
          aiIndicators: ['LLM_SUMMARIZATION', 'NLP_EXTRACTION']
        },
        { 
          value: 'minimal', 
          label: 'Minimal - Rarely deal with documents',
          description: 'Most data is already structured',
          aiIndicators: []
        }
      ],
      helpText: 'LLMs excel at understanding and extracting information from unstructured documents.'
    },
    {
      id: 'contentGeneration',
      type: 'radio',
      question: 'Is there a need to draft responses, write content, or generate creative output?',
      subtext: 'Examples: Email responses, report generation, content creation, code writing',
      options: [
        { 
          value: 'frequently', 
          label: 'Frequently - Significant content creation needs',
          description: 'Regularly producing written content',
          aiIndicators: ['GENERATIVE_CONTENT']
        },
        { 
          value: 'occasionally', 
          label: 'Occasionally - Some content generation',
          description: 'Periodic writing requirements',
          aiIndicators: ['GENERATIVE_CONTENT', 'LLM_SUMMARIZATION']
        },
        { 
          value: 'rarely', 
          label: 'Rarely - Minimal content creation',
          description: 'Not a significant part of the process',
          aiIndicators: []
        }
      ],
      helpText: 'Generative AI can accelerate content creation while maintaining quality.'
    },
    {
      id: 'knowledgeQuerying',
      type: 'radio',
      question: 'Does the process require querying a knowledge base using natural language?',
      subtext: 'Examples: "How do I fix error X?", "What is our policy on Y?", FAQ automation',
      options: [
        { 
          value: 'yes', 
          label: 'Yes - Natural language search would help significantly',
          description: 'Users struggle to find information',
          aiIndicators: ['RAG']
        },
        { 
          value: 'maybe', 
          label: 'Maybe - Could improve information access',
          description: 'Current search is adequate but could be better',
          aiIndicators: ['RAG']
        },
        { 
          value: 'no', 
          label: 'No - Information is easily accessible',
          description: 'No knowledge discovery challenges',
          aiIndicators: []
        }
      ],
      helpText: 'RAG combines knowledge bases with LLMs for intelligent Q&A systems.'
    },
    {
      id: 'complexReasoning',
      type: 'radio',
      question: 'Does the process involve complex reasoning across multiple information sources?',
      subtext: 'Examples: Research synthesis, multi-document analysis, connecting disparate data',
      options: [
        { 
          value: 'yes', 
          label: 'Yes - Complex analysis across sources',
          description: 'Requires synthesizing diverse information',
          aiIndicators: ['RAG', 'LLM_SUMMARIZATION']
        },
        { 
          value: 'sometimes', 
          label: 'Sometimes - Occasional complex analysis',
          description: 'Some cross-referencing needed',
          aiIndicators: ['LLM_SUMMARIZATION']
        },
        { 
          value: 'no', 
          label: 'No - Single source analysis',
          description: 'Information is straightforward',
          aiIndicators: []
        }
      ],
      helpText: 'LLMs can connect information across documents and reason about relationships.'
    }
  ],

  impact: [
    {
      id: 'timeSpent',
      type: 'slider',
      question: 'Estimated hours spent on this process per week (across all team members)',
      min: 0,
      max: 200,
      step: 5,
      defaultValue: 20,
      unit: 'hours/week',
      helpText: 'Higher time investment suggests greater potential ROI from automation.'
    },
    {
      id: 'errorCost',
      type: 'radio',
      question: 'What is the cost of errors in this process?',
      options: [
        { 
          value: 'critical', 
          label: 'Critical - Financial loss, legal/regulatory risk, or reputational damage',
          description: 'Errors have severe consequences',
          weight: 5
        },
        { 
          value: 'high', 
          label: 'High - Significant rework, customer impact',
          description: 'Errors cause substantial problems',
          weight: 4
        },
        { 
          value: 'moderate', 
          label: 'Moderate - Manageable but wasteful',
          description: 'Errors cause inconvenience and delays',
          weight: 3
        },
        { 
          value: 'low', 
          label: 'Low - Minor inconvenience',
          description: 'Errors are easily corrected',
          weight: 2
        }
      ],
      helpText: 'Higher error costs justify more investment in AI solutions.'
    },
    {
      id: 'scalability',
      type: 'radio',
      question: 'Is the process expected to scale significantly in the near future?',
      options: [
        { 
          value: 'rapid', 
          label: 'Yes - Rapid growth expected (2x+ in next year)',
          description: 'Current approach won\'t scale',
          weight: 5
        },
        { 
          value: 'moderate', 
          label: 'Moderate growth expected',
          description: 'Will need to handle more volume',
          weight: 3
        },
        { 
          value: 'stable', 
          label: 'Stable - No significant change expected',
          description: 'Volume will remain constant',
          weight: 1
        }
      ],
      helpText: 'AI solutions can provide scalability that manual processes cannot.'
    },
    {
      id: 'currentPainPoints',
      type: 'textarea',
      question: 'What are the top 3 pain points or challenges with the current process?',
      placeholder: '1. \n2. \n3. ',
      helpText: 'Understanding specific pain points helps tailor AI recommendations.'
    },
    {
      id: 'successMetrics',
      type: 'textarea',
      question: 'How would you measure success if AI was implemented?',
      placeholder: 'e.g., Reduce processing time by 50%, Decrease error rate by 90%, Save 20 hours/week...',
      helpText: 'Clear success metrics help prioritize and evaluate AI implementations.'
    }
  ]
};

export const generateSuggestedFileName = (processName) => {
  if (!processName) return 'AI_Assessment_Report';
  
  const cleanName = processName
    .trim()
    .replace(/[^a-zA-Z0-9\s]/g, '')
    .replace(/\s+/g, '_');
  
  const date = new Date().toISOString().split('T')[0];
  return `${cleanName}_AI_Assessment_${date}`;
};
