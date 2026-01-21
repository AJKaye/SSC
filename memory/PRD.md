# AI Diagnostic Questionnaire - Product Requirements Document

## Overview
The AI Diagnostic Questionnaire is a comprehensive, multi-step wizard application designed for Business Analysts to analyze existing business processes and identify specific opportunities where AI methods—from traditional machine learning to modern Large Language Models—can improve workflow, efficiency, or accuracy.

## Target Audience
- **Primary User:** Business Analysts (BAs) looking to modernize legacy workflows
- **Context:** BAs who may not be data scientists, requiring business-friendly language without obscure technical jargon

## Key Features

### 1. Landing Page
- SS&C branded interface with primary blue color (#0077C8)
- Clear value proposition and feature highlights
- Quick stats: **7 Assessment Sections**, **14 AI Methods Covered**, ~12min completion time
- Call-to-action to start assessment
- **"View Saved" button** to access saved assessments
- Sample assessment preview showing expected output

### 2. Session Management & Persistence
- **Automatic session creation** on first visit
- **Session token stored in localStorage** for persistence
- Assessments automatically linked to user sessions
- **Auto-save functionality** - assessments saved after completing intro section
- Resume in-progress assessments anytime

### 3. Multi-Step Questionnaire Wizard (7 Sections)

#### Section 1: Process Overview (3 questions)
- Process name input (used for report naming)
- Process description
- Department selection
- **Auto-creates assessment in database after completion**

#### Section 2: Data Availability & Quality (4 questions)
- Data volume assessment (Minimal to Large scale)
- Data structure types (Structured, Unstructured, Semi-structured, Images, Time Series, Graph, High-dimensional)
- Data update frequency
- Data quality rating
- **AI Indicators:** Triggers recommendations based on data characteristics

#### Section 3: Prediction & Classification - Supervised Learning (5 questions)
- Numeric prediction needs → Regression, Time Series, Ensemble
- Categorization needs → Classification, Ensemble
- Image/visual analysis → Computer Vision
- Human error assessment
- Historical outcome availability

#### Section 4: Pattern Discovery - Unsupervised Learning (4 questions)
- Segmentation needs → Clustering, Dimensionality Reduction
- Anomaly detection requirements → Anomaly Detection, Graph Learning
- Feature complexity → Dimensionality Reduction
- Data exploration value

#### Section 5: Content & Language - NLP & Generative AI (4 questions)
- Document processing needs → NLP, Generative AI, RAG
- Content generation requirements → Generative AI
- Knowledge base querying → RAG
- Sentiment analysis → NLP, Classification

#### Section 6: Advanced AI Methods - Specialized AI (5 questions)
- Personalization needs → **Recommendation Systems**
- Optimization requirements → **Optimization Models**, **Reinforcement Learning**
- Dynamic sequential decisions → **Reinforcement Learning**
- Network/relationship analysis → **Graph Learning**
- Multiple model combinations → **Ensemble Learning**

#### Section 7: Impact Assessment (5 questions)
- Time spent per week (slider: 0-200 hours)
- Cost of errors (Critical to Low)
- Scalability expectations
- Current pain points (open text)
- Success metrics definition

### 4. Saved Assessments Dashboard
- **View all saved assessments** (in-progress and completed)
- Status badges (In Progress / Completed)
- **Preview scores** for completed assessments
- **Continue button** to resume in-progress assessments
- **View Results** for completed assessments
- **Delete functionality** with confirmation dialog
- Empty state with call-to-action for new users

### 5. Real-Time AI Indicators
- As users answer questions, relevant AI methods are highlighted
- Color-coded badges by category:
  - **Blue:** Supervised Learning (Regression, Classification, Time Series)
  - **Purple:** Unsupervised Learning (Clustering, Anomaly Detection)
  - **Green:** Generative AI (NLP, LLM, RAG)
  - **Orange:** Data-related recommendations

### 6. Results Dashboard
- **Summary Cards:**
  - Data Readiness Score (0-100)
  - Implementation Priority Score (0-100)
  - Number of AI Opportunities identified
  
- **Top AI Recommendations:** Ranked list of applicable AI methods with:
  - Method name and category
  - Description
  - Example use cases
  - Relevance score

- **Category Breakdown:** Grouped recommendations by AI type

- **Export Functionality:**
  - **PDF Export** - Professional formatted PDF report with SS&C branding
  - **JSON Export** - Complete assessment data in JSON format
  - Auto-suggested filename based on process name

## Technical Architecture

### Backend Stack (FastAPI + MongoDB)
- **FastAPI** REST API with async MongoDB
- **Motor** for async MongoDB operations
- **ReportLab** for PDF generation
- Session management with UUID tokens
- Assessment CRUD operations

### API Endpoints
```
POST   /api/sessions                    - Create new session
GET    /api/sessions/{token}            - Get session by token

POST   /api/assessments                 - Create assessment
GET    /api/assessments                 - List assessments (with filters)
GET    /api/assessments/{id}            - Get assessment
PUT    /api/assessments/{id}            - Update assessment
DELETE /api/assessments/{id}            - Delete assessment
POST   /api/assessments/{id}/complete   - Complete assessment with results

GET    /api/assessments/{id}/export/pdf  - Download PDF report
GET    /api/assessments/{id}/export/json - Download JSON export
```

### Frontend Stack
- React.js with hooks
- Tailwind CSS for styling
- Shadcn/UI component library
- Lucide React for icons
- Sonner for toast notifications

### Design System
- **Primary Color:** SS&C Blue (#0077C8 / HSL: 204 100% 39%)
- **Typography:** 
  - Display: Space Grotesk
  - Body: Inter
- **Component Variants:** Custom button and badge variants for AI categories

### File Structure
```
/app/frontend/src/
├── App.js                          # Main app with state management
├── services/
│   └── api.js                      # API service layer
├── components/
│   ├── LandingPage.jsx             # Welcome page
│   ├── SavedAssessments.jsx        # Saved assessments dashboard
│   ├── QuestionnaireWizard.jsx     # Multi-step form controller
│   ├── QuestionCard.jsx            # Individual question renderer
│   ├── StepIndicator.jsx           # Progress stepper
│   ├── AIIndicator.jsx             # AI method badges/panels
│   └── ResultsDashboard.jsx        # Final results view
├── data/
│   └── questionnaireData.js        # Questions, AI methods, and logic
└── index.css                       # Design system tokens

/app/backend/
├── server.py                       # FastAPI application with all endpoints
├── requirements.txt                # Python dependencies
└── .env                            # Environment configuration
```

## Complete AI Method Coverage (14 Methods)

### Supervised Learning (5 Methods)
| Method | Description | Triggered By |
|--------|-------------|--------------|
| **Regression Models** | Linear/Polynomial regression for continuous predictions | Numeric predictions, large data |
| **Classification Models** | Random Forest, SVM for categorization | Binary/multi-class decisions |
| **Time Series Forecasting** | ARIMA, Prophet, LSTM for sequential data | Time-stamped data, trends |
| **Computer Vision** | CNN, OCR for image analysis | Images, scanned documents |
| **Ensemble Learning** | XGBoost, Stacking for accuracy | High-stakes predictions |

### Unsupervised Learning (3 Methods)
| Method | Description | Triggered By |
|--------|-------------|--------------|
| **Clustering** | K-Means, DBSCAN for grouping | Segmentation without labels |
| **Anomaly Detection** | Isolation Forests for outliers | Fraud, errors, rare events |
| **Dimensionality Reduction** | PCA, t-SNE for feature reduction | High-dimensional data |

### NLP & Generative AI (3 Methods)
| Method | Description | Triggered By |
|--------|-------------|--------------|
| **Natural Language Processing** | Entity extraction, sentiment analysis | Document processing |
| **Generative AI (LLMs)** | GPT, Claude for text generation | Content creation, summarization |
| **RAG** | Retrieval-Augmented Generation | Knowledge base querying |

### Specialized AI (4 Methods)
| Method | Description | Triggered By |
|--------|-------------|--------------|
| **Recommendation Systems** | Collaborative/content filtering | Personalization needs |
| **Reinforcement Learning** | Q-Learning, Policy Gradients | Dynamic decisions, optimization |
| **Graph Learning** | GNN, Knowledge Graphs | Network/relationship analysis |
| **Optimization Models** | Linear programming, genetic algorithms | Resource allocation, scheduling |

## Data Models

### Session
```json
{
  "id": "uuid",
  "session_token": "uuid",
  "name": "optional",
  "email": "optional",
  "created_at": "datetime",
  "last_active": "datetime"
}
```

### Assessment
```json
{
  "id": "uuid",
  "session_id": "uuid",
  "process_name": "string",
  "process_description": "string",
  "department": "string",
  "answers": {},
  "results": {
    "data_readiness_score": 0,
    "priority_score": 0,
    "ai_opportunities_count": 0,
    "recommendations": [],
    "time_spent_hours": 0,
    "error_cost": "string",
    "scalability": "string"
  },
  "status": "in_progress | completed",
  "created_at": "datetime",
  "updated_at": "datetime",
  "completed_at": "datetime | null"
}
```

## Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile responsive design tested on 400px+ viewport widths

## Future Enhancements (Out of Scope)
- User authentication with email/password
- Team collaboration and sharing
- Assessment templates
- Comparison of multiple assessments
- Integration with project management tools
