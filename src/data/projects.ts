export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  details: string;
  tech: string[];
  status: 'Completed' | 'Ongoing' | 'Live';
  gradient: string;
  pattern: string;
  icon: string;
}

export const projects: Project[] = [
  {
    id: 'cctv-detection',
    title: 'CCTV Abnormal Behaviour Detection',
    category: 'Computer Vision',
    description:
      'Real-time anomaly detection in CCTV footage using a MobileNetV2 + LSTM two-stage pipeline, validated across three distinct video sources.',
    details:
      'Cross-validated on UCF-Crime, ShanghaiTech, and self-recorded Indian campus footage. Optimised for CPU-only real-time inference. Served via FastAPI with a React dashboard.',
    tech: ['PyTorch', 'MobileNetV2', 'LSTM', 'FastAPI', 'React'],
    status: 'Ongoing',
    gradient: 'linear-gradient(135deg, #0F1D3D 0%, #1B2A4A 50%, #2D4A7A 100%)',
    pattern: 'radial',
    icon: '🎥',
  },
  {
    id: 'stock-prediction',
    title: 'AI Stock Market Prediction System',
    category: 'ML Forecasting',
    description:
      'End-to-end stock forecasting with 12+ engineered technical indicators, three competing models, and sentiment-adjusted predictions.',
    details:
      'LSTM, Random Forest, and Linear Regression models trained on 60-day sliding windows. GridSearchCV with TimeSeriesSplit for tuning. Financial news sentiment via TextBlob layered on top. Served via FastAPI.',
    tech: ['TensorFlow', 'Scikit-learn', 'FastAPI', 'yFinance', 'TextBlob'],
    status: 'Completed',
    gradient: 'linear-gradient(135deg, #1a3a5c 0%, #2D4A7A 50%, #4a7ab5 100%)',
    pattern: 'lines',
    icon: '📈',
  },
  {
    id: 'kasparro-audit',
    title: 'Kasparro AI Readiness Audit',
    category: 'LLM / Product',
    description:
      'AI audit platform evaluating how well Shopify store content is understood by AI shopping assistants and recommendation engines.',
    details:
      'Pulls store data via Shopify Admin GraphQL API, uses OpenAI to detect gaps, generates a quantified AI Readiness Score with prioritised recommendations. Re-audits to show measurable improvement.',
    tech: ['FastAPI', 'OpenAI API', 'Shopify GraphQL', 'React/Next.js', 'PostgreSQL'],
    status: 'Ongoing',
    gradient: 'linear-gradient(135deg, #0d2137 0%, #163a5f 50%, #1f5a8a 100%)',
    pattern: 'dots',
    icon: '🤖',
  },
  {
    id: 'energy-theft',
    title: 'Energy Theft Detection & Audit',
    category: 'Explainable ML',
    description:
      'Explainable ML system flagging electricity accounts with theft-risk probabilities and per-feature contribution explanations.',
    details:
      'XGBoost classifier with 6 engineered statistical features, native feature-contribution explainability. FastAPI REST API with Streamlit/Plotly dashboard for consumption-curve and attribution charts.',
    tech: ['XGBoost', 'FastAPI', 'Streamlit', 'Plotly', 'Docker'],
    status: 'Completed',
    gradient: 'linear-gradient(135deg, #1B2A4A 0%, #2a4a6a 50%, #3d6a8a 100%)',
    pattern: 'grid',
    icon: '⚡',
  },
  {
    id: 'plant-id',
    title: 'Plant Identification System',
    category: 'Computer Vision',
    description:
      'Full-pipeline image classifier built from custom-collected campus plant photos — data collection through deployment.',
    details:
      '800 custom-collected images across 5 species. MobileNetV2 transfer learning with two-stage fine-tuning. Augmentation pipeline. Deployed via Streamlit for real-time species prediction.',
    tech: ['TensorFlow', 'Keras', 'MobileNetV2', 'Streamlit'],
    status: 'Completed',
    gradient: 'linear-gradient(135deg, #0a2a1a 0%, #1a4a3a 50%, #2a6a5a 100%)',
    pattern: 'organic',
    icon: '🌿',
  },
  {
    id: 'fashion-chatbot',
    title: 'Advanced Fashion Chatbot',
    category: 'NLP',
    description:
      'Intelligent chatbot combining classical and modern NLP — keyword extraction, intent classification, NER, and transformer embeddings.',
    details:
      'KeyBERT + YAKE keyword extraction, TF-IDF + Logistic Regression + MLP intent classification, spaCy NER, Hugging Face BERT embeddings, and Word2Vec for nuanced fashion query understanding.',
    tech: ['Scikit-learn', 'HuggingFace BERT', 'spaCy', 'KeyBERT', 'Word2Vec'],
    status: 'Completed',
    gradient: 'linear-gradient(135deg, #2a1a3a 0%, #4a2a5a 50%, #6a3a7a 100%)',
    pattern: 'waves',
    icon: '👗',
  },
];
