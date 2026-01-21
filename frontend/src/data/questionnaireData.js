// AI Diagnostic Questionnaire Data Structure
// This contains all questions, options, and AI indicator mappings

export const AI_METHODS = {
  // === SUPERVISED LEARNING ===
  REGRESSION: {
    id: 'regression',
    name: 'Regression Models',
    category: 'supervised',
    description: 'Linear/Polynomial regression for predicting continuous numerical values',
    icon: 'TrendingUp',
    useCases: ['Sales forecasting', 'Price prediction', 'Demand planning', 'Risk scoring']
  },
  CLASSIFICATION: {
    id: 'classification',
    name: 'Classification Models',
    category: 'supervised',
    description: 'Random Forest, Logistic Regression, SVM for categorizing data into discrete classes',
    icon: 'GitBranch',
    useCases: ['Fraud detection', 'Approval/Rejection', 'Customer churn', 'Sentiment analysis']
  },
  TIME_SERIES: {
    id: 'timeSeries',
    name: 'Time Series Forecasting',
    category: 'supervised',
    description: 'ARIMA, Prophet, LSTM for sequential data prediction over time',
    icon: 'Activity',
    useCases: ['Inventory forecasting', 'Revenue prediction', 'Trend analysis', 'Capacity planning']
  },
  COMPUTER_VISION: {
    id: 'computerVision',
    name: 'Computer Vision',
    category: 'supervised',
    description: 'CNN, object detection, OCR for image and video analysis',
    icon: 'Eye',
    useCases: ['Document scanning', 'Quality inspection', 'Image classification', 'Facial recognition']
  },
  ENSEMBLE: {
    id: 'ensemble',
    name: 'Ensemble Learning',
    category: 'supervised',
    description: 'XGBoost, Random Forest, Stacking - combining multiple models for better accuracy',
    icon: 'Layers',
    useCases: ['Complex predictions', 'Competition-winning models', 'Risk assessment', 'Credit scoring']
  },

  // === UNSUPERVISED LEARNING ===
  CLUSTERING: {
    id: 'clustering',
    name: 'Clustering',
    category: 'unsupervised',
    description: 'K-Means, DBSCAN, Hierarchical clustering to group similar items',
    icon: 'Circle',
    useCases: ['Customer segmentation', 'Product grouping', 'Market analysis', 'Behavior patterns']
  },
  ANOMALY_DETECTION: {
    id: 'anomalyDetection',
    name: 'Anomaly Detection',
    category: 'unsupervised',
    description: 'Isolation Forests, Autoencoders for finding outliers and rare events',
    icon: 'AlertTriangle',
    useCases: ['Fraud detection', 'Error identification', 'Quality control', 'Security monitoring']
  },
  DIMENSIONALITY_REDUCTION: {
    id: 'dimensionalityReduction',
    name: 'Dimensionality Reduction',
    category: 'unsupervised',
    description: 'PCA, t-SNE, UMAP for reducing feature complexity and visualization',
    icon: 'Minimize2',
    useCases: ['Feature engineering', 'Data visualization', 'Noise reduction', 'Compression']
  },

  // === GENERATIVE AI / NLP ===
  NLP: {
    id: 'nlp',
    name: 'Natural Language Processing',
    category: 'generative',
    description: 'Text analysis, entity extraction, sentiment analysis, language understanding',
    icon: 'FileText',
    useCases: ['Contract analysis', 'Email parsing', 'Chatbots', 'Document classification']
  },
  GENERATIVE_AI: {
    id: 'generativeAI',
    name: 'Generative AI (LLMs)',
    category: 'generative',
    description: 'GPT, Claude, Gemini for text generation, summarization, and reasoning',
    icon: 'Sparkles',
    useCases: ['Content creation', 'Code generation', 'Summarization', 'Question answering']
  },
  RAG: {
    id: 'rag',
    name: 'RAG (Retrieval-Augmented Generation)',
    category: 'generative',
    description: 'Combine LLMs with knowledge bases for accurate, grounded responses',
    icon: 'Search',
    useCases: ['Enterprise search', 'FAQ automation', 'Support chatbots', 'Knowledge management']
  },

  // === SPECIALIZED METHODS ===
  RECOMMENDATION: {
    id: 'recommendation',
    name: 'Recommendation Systems',
    category: 'specialized',
    description: 'Collaborative filtering, content-based filtering for personalized suggestions',
    icon: 'ThumbsUp',
    useCases: ['Product recommendations', 'Content personalization', 'Next best action', 'Cross-selling']
  },
  REINFORCEMENT: {
    id: 'reinforcement',
    name: 'Reinforcement Learning',
    category: 'specialized',
    description: 'Q-Learning, Policy Gradients for learning optimal actions through trial and error',
    icon: 'Gamepad2',
    useCases: ['Process optimization', 'Dynamic pricing', 'Resource allocation', 'Robotics control']
  },
  GRAPH_LEARNING: {
    id: 'graphLearning',
    name: 'Graph Learning',
    category: 'specialized',
    description: 'GNN, Knowledge Graphs for analyzing relationships and network structures',
    icon: 'Network',
    useCases: ['Fraud networks', 'Social analysis', 'Supply chain', 'Knowledge representation']
  },
  OPTIMIZATION: {
    id: 'optimization',
    name: 'Optimization Models',
    category: 'specialized',
    description: 'Linear programming, genetic algorithms, constraint optimization',
    icon: 'Settings',
    useCases: ['Route optimization', 'Resource scheduling', 'Portfolio optimization', 'Inventory management']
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
    title: 'Prediction & Classification',
    subtitle: 'Supervised Learning Opportunities',
    icon: 'Target',
    description: 'Identify processes that involve predictions, classifications, or forecasting from labeled data.'
  },
  {
    id: 'unsupervised',
    title: 'Pattern Discovery',
    subtitle: 'Unsupervised Learning Opportunities',
    icon: 'Layers',
    description: 'Discover hidden patterns, segments, anomalies, and reduce data complexity.'
  },
  {
    id: 'generative',
    title: 'Content & Language',
    subtitle: 'NLP & Generative AI Opportunities',
    icon: 'Sparkles',
    description: 'Explore how NLP and Large Language Models can transform document processing and content generation.'
  },
  {
    id: 'specialized',
    title: 'Advanced AI Methods',
    subtitle: 'Specialized AI Opportunities',
    icon: 'Zap',
    description: 'Identify needs for recommendations, optimization, reinforcement learning, and graph analysis.'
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
        { value: 'supply', label: 'Supply Chain & Logistics' },
        { value: 'rnd', label: 'R&D / Product' },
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
          aiIndicators: ['GENERATIVE_AI']
        },
        { 
          value: 'moderate', 
          label: 'Moderate (1,000 - 100,000 records)',
          description: 'Reasonable dataset, suitable for basic ML',
          aiIndicators: ['CLASSIFICATION', 'CLUSTERING', 'NLP']
        },
        { 
          value: 'substantial', 
          label: 'Substantial (100,000 - 1M records)',
          description: 'Good foundation for most ML approaches',
          aiIndicators: ['REGRESSION', 'CLASSIFICATION', 'TIME_SERIES', 'CLUSTERING', 'ANOMALY_DETECTION', 'ENSEMBLE', 'RECOMMENDATION']
        },
        { 
          value: 'large', 
          label: 'Large (> 1M records)',
          description: 'Enterprise-scale data, excellent for deep learning',
          aiIndicators: ['REGRESSION', 'CLASSIFICATION', 'TIME_SERIES', 'CLUSTERING', 'ANOMALY_DETECTION', 'COMPUTER_VISION', 'ENSEMBLE', 'DIMENSIONALITY_REDUCTION', 'REINFORCEMENT']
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
          aiIndicators: ['REGRESSION', 'CLASSIFICATION', 'CLUSTERING', 'ENSEMBLE', 'OPTIMIZATION']
        },
        { 
          value: 'unstructuredText', 
          label: 'Unstructured Text (PDFs, emails, documents)',
          description: 'Free-form text that needs parsing',
          aiIndicators: ['NLP', 'GENERATIVE_AI', 'RAG']
        },
        { 
          value: 'semiStructured', 
          label: 'Semi-structured (JSON, XML, logs)',
          description: 'Formatted but flexible data',
          aiIndicators: ['CLASSIFICATION', 'NLP', 'ANOMALY_DETECTION']
        },
        { 
          value: 'images', 
          label: 'Images or Scanned Documents',
          description: 'Visual data requiring OCR or analysis',
          aiIndicators: ['COMPUTER_VISION', 'NLP']
        },
        { 
          value: 'timeSeries', 
          label: 'Time-stamped/Sequential Data',
          description: 'Data with temporal patterns',
          aiIndicators: ['TIME_SERIES', 'ANOMALY_DETECTION', 'REINFORCEMENT']
        },
        { 
          value: 'graph', 
          label: 'Network/Relationship Data',
          description: 'Connections between entities (org charts, transactions)',
          aiIndicators: ['GRAPH_LEARNING', 'RECOMMENDATION']
        },
        { 
          value: 'highDimensional', 
          label: 'High-dimensional Data (100+ features)',
          description: 'Many variables per record',
          aiIndicators: ['DIMENSIONALITY_REDUCTION', 'ENSEMBLE']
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
          aiIndicators: ['ANOMALY_DETECTION', 'REINFORCEMENT', 'TIME_SERIES']
        },
        { 
          value: 'daily', 
          label: 'Daily Batch',
          description: 'Data processed once per day',
          aiIndicators: ['REGRESSION', 'CLASSIFICATION', 'TIME_SERIES', 'RECOMMENDATION']
        },
        { 
          value: 'weekly', 
          label: 'Weekly or Monthly',
          description: 'Periodic data updates',
          aiIndicators: ['REGRESSION', 'CLUSTERING', 'OPTIMIZATION']
        },
        { 
          value: 'adhoc', 
          label: 'Ad-hoc / Irregular',
          description: 'No predictable schedule',
          aiIndicators: ['GENERATIVE_AI', 'RAG', 'NLP']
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
          aiIndicators: ['REGRESSION', 'CLASSIFICATION', 'TIME_SERIES', 'CLUSTERING', 'ENSEMBLE']
        },
        { 
          value: 'good', 
          label: 'Good - Minor gaps, occasional errors',
          description: 'May need some preprocessing',
          aiIndicators: ['CLASSIFICATION', 'CLUSTERING', 'NLP', 'ANOMALY_DETECTION']
        },
        { 
          value: 'fair', 
          label: 'Fair - Significant gaps, needs cleaning',
          description: 'Requires data preparation effort',
          aiIndicators: ['GENERATIVE_AI', 'RAG', 'DIMENSIONALITY_REDUCTION']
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
      subtext: 'Examples: forecasting sales figures, estimating costs, predicting inventory needs, scoring risk',
      options: [
        { 
          value: 'yes', 
          label: 'Yes - We need to predict specific numerical values',
          description: 'There\'s a clear numerical outcome we want to forecast',
          aiIndicators: ['REGRESSION', 'TIME_SERIES', 'ENSEMBLE']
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
      subtext: 'Examples: Approve/Reject decisions, Fraud/Legitimate, High/Medium/Low priority, Sentiment',
      options: [
        { 
          value: 'binary', 
          label: 'Yes - Binary decisions (Yes/No, Accept/Reject)',
          description: 'Two-choice classification',
          aiIndicators: ['CLASSIFICATION', 'ENSEMBLE']
        },
        { 
          value: 'multiclass', 
          label: 'Yes - Multiple categories (3+ classes)',
          description: 'Three or more possible classifications',
          aiIndicators: ['CLASSIFICATION', 'ENSEMBLE']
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
      id: 'imageAnalysis',
      type: 'radio',
      question: 'Does the process involve analyzing images, videos, or visual documents?',
      subtext: 'Examples: Document OCR, quality inspection, object detection, facial recognition',
      options: [
        { 
          value: 'extensive', 
          label: 'Yes - Visual analysis is core to the workflow',
          description: 'Heavy reliance on image/video processing',
          aiIndicators: ['COMPUTER_VISION']
        },
        { 
          value: 'moderate', 
          label: 'Moderate - Some visual document processing',
          description: 'Occasional image analysis needs',
          aiIndicators: ['COMPUTER_VISION', 'NLP']
        },
        { 
          value: 'no', 
          label: 'No - No visual data processing',
          description: 'Process doesn\'t involve images',
          aiIndicators: []
        }
      ],
      helpText: 'Computer vision can automate visual inspection and document digitization.'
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
          aiIndicators: ['CLASSIFICATION', 'REGRESSION', 'ANOMALY_DETECTION', 'ENSEMBLE']
        },
        { 
          value: 'moderate', 
          label: 'Moderate - Occasional errors',
          description: 'Some mistakes but manageable',
          aiIndicators: ['CLASSIFICATION', 'ENSEMBLE']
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
          aiIndicators: ['REGRESSION', 'CLASSIFICATION', 'TIME_SERIES', 'ENSEMBLE']
        },
        { 
          value: 'some', 
          label: 'Partial - Some historical data exists',
          description: 'Limited but usable training data',
          aiIndicators: ['CLASSIFICATION', 'ENSEMBLE']
        },
        { 
          value: 'none', 
          label: 'No - Outcomes not tracked',
          description: 'Would need to start collecting',
          aiIndicators: ['CLUSTERING', 'GENERATIVE_AI', 'DIMENSIONALITY_REDUCTION']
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
          aiIndicators: ['CLUSTERING', 'DIMENSIONALITY_REDUCTION']
        },
        { 
          value: 'explore', 
          label: 'Maybe - Would like to explore patterns',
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
      subtext: 'Examples: Fraud detection, error identification, unusual transactions, security threats',
      options: [
        { 
          value: 'critical', 
          label: 'Yes - Critical to our process',
          description: 'Missing anomalies has serious consequences',
          aiIndicators: ['ANOMALY_DETECTION', 'GRAPH_LEARNING']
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
      id: 'featureComplexity',
      type: 'radio',
      question: 'Does your data have many variables (features) that are difficult to analyze together?',
      subtext: 'Examples: Hundreds of metrics, complex survey responses, sensor readings',
      options: [
        { 
          value: 'yes', 
          label: 'Yes - High-dimensional data (50+ features)',
          description: 'Too many variables to analyze manually',
          aiIndicators: ['DIMENSIONALITY_REDUCTION', 'ENSEMBLE']
        },
        { 
          value: 'moderate', 
          label: 'Moderate - 10-50 features',
          description: 'Manageable but complex',
          aiIndicators: ['DIMENSIONALITY_REDUCTION']
        },
        { 
          value: 'no', 
          label: 'No - Simple, low-dimensional data',
          description: 'Few variables, easy to understand',
          aiIndicators: []
        }
      ],
      helpText: 'Dimensionality reduction helps visualize and simplify complex data.'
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
          aiIndicators: ['CLUSTERING', 'DIMENSIONALITY_REDUCTION', 'GRAPH_LEARNING']
        },
        { 
          value: 'somewhat', 
          label: 'Somewhat - Nice to have',
          description: 'Could be useful for reporting',
          aiIndicators: ['CLUSTERING', 'DIMENSIONALITY_REDUCTION']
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
      question: 'Does the workflow involve reading, summarizing, or extracting data from documents?',
      subtext: 'Examples: Contracts, legal documents, research papers, customer emails, support tickets',
      options: [
        { 
          value: 'extensive', 
          label: 'Yes - Document processing is core to the workflow',
          description: 'Heavy reliance on document analysis',
          aiIndicators: ['NLP', 'GENERATIVE_AI', 'RAG']
        },
        { 
          value: 'moderate', 
          label: 'Moderate - Some document review required',
          description: 'Documents are part of the process',
          aiIndicators: ['NLP', 'GENERATIVE_AI']
        },
        { 
          value: 'minimal', 
          label: 'Minimal - Rarely deal with documents',
          description: 'Most data is already structured',
          aiIndicators: []
        }
      ],
      helpText: 'NLP and LLMs excel at understanding and extracting information from unstructured documents.'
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
          aiIndicators: ['GENERATIVE_AI']
        },
        { 
          value: 'occasionally', 
          label: 'Occasionally - Some content generation',
          description: 'Periodic writing requirements',
          aiIndicators: ['GENERATIVE_AI', 'NLP']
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
          aiIndicators: ['RAG', 'NLP']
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
      id: 'sentimentAnalysis',
      type: 'radio',
      question: 'Is understanding sentiment, tone, or intent in text important?',
      subtext: 'Examples: Customer feedback analysis, social media monitoring, support ticket triage',
      options: [
        { 
          value: 'yes', 
          label: 'Yes - Understanding sentiment is important',
          description: 'Need to gauge emotions or opinions',
          aiIndicators: ['NLP', 'CLASSIFICATION']
        },
        { 
          value: 'sometimes', 
          label: 'Sometimes - Occasional need',
          description: 'Useful for specific use cases',
          aiIndicators: ['NLP']
        },
        { 
          value: 'no', 
          label: 'No - Not relevant',
          description: 'Sentiment doesn\'t matter for this process',
          aiIndicators: []
        }
      ],
      helpText: 'NLP can automatically detect sentiment and classify text by intent.'
    }
  ],

  specialized: [
    {
      id: 'personalization',
      type: 'radio',
      question: 'Does the process involve providing personalized suggestions or recommendations?',
      subtext: 'Examples: Product recommendations, content suggestions, next best action, cross-selling',
      options: [
        { 
          value: 'core', 
          label: 'Yes - Personalization is core to the process',
          description: 'Recommendations drive key outcomes',
          aiIndicators: ['RECOMMENDATION', 'GRAPH_LEARNING']
        },
        { 
          value: 'helpful', 
          label: 'Would be helpful - Could improve experience',
          description: 'Not currently doing this but should',
          aiIndicators: ['RECOMMENDATION']
        },
        { 
          value: 'no', 
          label: 'No - Not applicable',
          description: 'No personalization needed',
          aiIndicators: []
        }
      ],
      helpText: 'Recommendation systems can significantly improve engagement and conversion.'
    },
    {
      id: 'optimization',
      type: 'radio',
      question: 'Does the process involve optimizing resource allocation, scheduling, or routing?',
      subtext: 'Examples: Route optimization, staff scheduling, inventory allocation, portfolio optimization',
      options: [
        { 
          value: 'yes', 
          label: 'Yes - Optimization is a key challenge',
          description: 'Need to find optimal solutions under constraints',
          aiIndicators: ['OPTIMIZATION', 'REINFORCEMENT']
        },
        { 
          value: 'sometimes', 
          label: 'Sometimes - Occasional optimization needs',
          description: 'Some decisions could be optimized',
          aiIndicators: ['OPTIMIZATION']
        },
        { 
          value: 'no', 
          label: 'No - No optimization required',
          description: 'Process is straightforward',
          aiIndicators: []
        }
      ],
      helpText: 'Optimization models can dramatically improve efficiency and reduce costs.'
    },
    {
      id: 'dynamicDecisions',
      type: 'radio',
      question: 'Does the process require making sequential decisions that affect future outcomes?',
      subtext: 'Examples: Dynamic pricing, inventory replenishment, game strategies, robot control',
      options: [
        { 
          value: 'yes', 
          label: 'Yes - Decisions impact future states',
          description: 'Actions have long-term consequences',
          aiIndicators: ['REINFORCEMENT', 'OPTIMIZATION']
        },
        { 
          value: 'somewhat', 
          label: 'Somewhat - Some sequential dependencies',
          description: 'Partial feedback loops exist',
          aiIndicators: ['REINFORCEMENT']
        },
        { 
          value: 'no', 
          label: 'No - Decisions are independent',
          description: 'Each decision stands alone',
          aiIndicators: []
        }
      ],
      helpText: 'Reinforcement learning excels at learning optimal strategies through trial and error.'
    },
    {
      id: 'networkAnalysis',
      type: 'radio',
      question: 'Does the process involve analyzing relationships or networks between entities?',
      subtext: 'Examples: Fraud rings, social networks, supply chain dependencies, org structures',
      options: [
        { 
          value: 'yes', 
          label: 'Yes - Relationships are key to analysis',
          description: 'Understanding connections is critical',
          aiIndicators: ['GRAPH_LEARNING', 'RECOMMENDATION']
        },
        { 
          value: 'sometimes', 
          label: 'Sometimes - Relationships occasionally matter',
          description: 'Some network effects exist',
          aiIndicators: ['GRAPH_LEARNING']
        },
        { 
          value: 'no', 
          label: 'No - Entities are independent',
          description: 'No significant relationships to analyze',
          aiIndicators: []
        }
      ],
      helpText: 'Graph learning can uncover hidden patterns in complex relationship networks.'
    },
    {
      id: 'multipleModels',
      type: 'radio',
      question: 'Would combining multiple prediction methods improve accuracy for critical decisions?',
      subtext: 'Examples: Credit risk scoring, medical diagnosis, fraud prevention with high stakes',
      options: [
        { 
          value: 'yes', 
          label: 'Yes - Accuracy is critical, want best results',
          description: 'Willing to invest in complex solutions',
          aiIndicators: ['ENSEMBLE']
        },
        { 
          value: 'maybe', 
          label: 'Maybe - Worth exploring',
          description: 'Could improve important predictions',
          aiIndicators: ['ENSEMBLE']
        },
        { 
          value: 'no', 
          label: 'No - Simple models are sufficient',
          description: 'Accuracy requirements are not extreme',
          aiIndicators: []
        }
      ],
      helpText: 'Ensemble methods combine models to achieve state-of-the-art accuracy.'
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
