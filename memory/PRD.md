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
- Quick stats: 6 Assessment Sections, 10+ AI Methods, ~10min completion time
- Call-to-action to start assessment
- Sample assessment preview showing expected output

### 2. Multi-Step Questionnaire Wizard (6 Sections)

#### Section 1: Process Overview
- Process name input (used for report naming)
- Process description
- Department selection

#### Section 2: Data Availability & Quality
- Data volume assessment (Minimal to Large scale)
- Data structure types (Structured, Unstructured, Semi-structured, Images, Time Series)
- Data update frequency
- Data quality rating
- **AI Indicators:** Triggers recommendations based on data characteristics

#### Section 3: Decision Making & Prediction (Supervised Learning)
- Numeric prediction needs → Regression/Time Series
- Categorization needs → Classification Models
- Human error assessment
- Historical outcome availability

#### Section 4: Pattern Recognition (Unsupervised Learning)  
- Segmentation needs → K-Means Clustering
- Anomaly detection requirements → Isolation Forests
- Data exploration value

#### Section 5: Content & Reasoning (Generative AI / LLMs)
- Document processing needs → NLP/LLM Summarization
- Content generation requirements → Generative AI
- Knowledge base querying → RAG
- Complex reasoning across sources

#### Section 6: Impact Assessment
- Time spent per week (slider: 0-200 hours)
- Cost of errors (Critical to Low)
- Scalability expectations
- Current pain points (open text)
- Success metrics definition

### 3. Real-Time AI Indicators
- As users answer questions, relevant AI methods are highlighted
- Color-coded badges by category:
  - **Blue:** Supervised Learning (Regression, Classification, Time Series)
  - **Purple:** Unsupervised Learning (Clustering, Anomaly Detection)
  - **Green:** Generative AI (NLP, LLM, RAG)
  - **Orange:** Data-related recommendations

### 4. Results Dashboard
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
  - Auto-suggested filename based on process name
  - JSON export with complete assessment data

## Technical Architecture

### Frontend Stack
- React.js with hooks
- Tailwind CSS for styling
- Shadcn/UI component library
- Lucide React for icons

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
├── components/
│   ├── LandingPage.jsx            # Welcome page
│   ├── QuestionnaireWizard.jsx    # Multi-step form controller
│   ├── QuestionCard.jsx           # Individual question renderer
│   ├── StepIndicator.jsx          # Progress stepper
│   ├── AIIndicator.jsx            # AI method badges/panels
│   └── ResultsDashboard.jsx       # Final results view
├── data/
│   └── questionnaireData.js       # Questions, AI methods, and logic
└── index.css                      # Design system tokens
```

## AI Method Coverage

| Category | Method | Indicators |
|----------|--------|------------|
| Supervised | Regression Models | Numeric predictions, large data |
| Supervised | Classification | Categorization, binary/multi-class |
| Supervised | Time Series Forecasting | Sequential data, forecasting needs |
| Supervised | Computer Vision | Image data, document scanning |
| Unsupervised | K-Means Clustering | Segmentation without labels |
| Unsupervised | Anomaly Detection | Fraud, outliers, rare events |
| Generative | NLP/Text Extraction | Document processing |
| Generative | LLM Summarization | Long document analysis |
| Generative | RAG | Knowledge base querying |
| Generative | Content Generation | Drafting, writing, code |

## Mock Functionality Note
This is a **frontend prototype** with mock data. Key behaviors:
- All data is stored in browser state (not persisted to backend)
- Export creates a downloadable JSON file client-side
- AI recommendations are calculated based on answer patterns
- No user authentication or data persistence

## Future Enhancements (Out of Scope)
- Backend persistence for assessments
- User accounts and saved assessments
- PDF export with formatted report
- Team collaboration features
- Integration with AI platform for actual implementation guidance

## Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile responsive design tested on 400px+ viewport widths
