export const socialLinks = [
  { icon: 'facebook-f', url: 'https://www.facebook.com/profile.php?id=100084996735613', label: 'Facebook' },
  { icon: 'twitter', url: 'https://x.com/Kesava_choudary', label: 'Twitter' },
  { icon: 'instagram', url: 'https://www.instagram.com/tech_with_kesava/', label: 'Instagram' },
  { icon: 'youtube', url: 'https://www.youtube.com/@Tech_With_Kesava', label: 'YouTube' },
  { icon: 'linkedin', url: 'https://www.linkedin.com/in/kesava-kantipudi-00550a291/', label: 'LinkedIn' },
  { icon: 'github', url: 'https://github.com/kesavakantipudi/', label: 'GitHub' }
];

export const skillGroups = [
  {
    title: 'Programming & Databases',
    icon: 'code',
    items: ['Python', 'Java', 'SQL', 'C', 'HTML', 'CSS', 'JavaScript']
  },
  {
    title: 'Data Analytics & Tools',
    icon: 'chart',
    items: ['Excel', 'Power BI', 'SharePoint', 'Power Automate']
  },
  {
    title: 'Machine Learning',
    icon: 'chip',
    items: ['TensorFlow', 'PyTorch', 'NLP', 'Sentiment Analysis', 'Computer Vision']
  },
  {
    title: 'AWS & Cloud',
    icon: 'cloud',
    items: ['S3', 'EC2', 'IAM', 'Rekognition', 'Transcribe', 'Lex', 'Translate']
  },
  {
    title: 'Generative AI & NLP',
    icon: 'network',
    items: ['LLMs', 'RAG', 'Prompt Engineering', 'Multimodal AI', 'Document Analysis']
  },
  {
    title: 'Frontend & Interactive UI',
    icon: 'window',
    items: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Streamlit', 'Responsive Design']
  }
];

export const projects = [
  {
    title: 'Geo-Agent: Satellite Intelligence Agent',
    status: 'In development',
    art: 'satellite',
    description: 'A final-year team project that compares satellite observations over time to track changes in vegetation and surface water. The prototype flags gaps in satellite coverage instead of guessing.',
    tech: ['Python', 'FastAPI', 'PostGIS'],
    repo: 'https://github.com/kesavakantipudi/Geo-Agent'
  },
  {
    title: 'Multi-Task Learning with Gradient Surgery',
    art: 'gradients',
    description: 'TensorFlow multi-task learning with PCGrad training. Shared backbone with gradient surgery to reduce task conflict. Streamlit dashboard for monitoring metrics.',
    tech: ['TensorFlow', 'Streamlit', 'Deep Learning'],
    repo: 'https://github.com/kesavakantipudi/Multi-Task-Learning-Model-with-Gradient-Surgery-using-TensorFlow-and-Streamlit'
  },
  {
    title: 'Speech-to-Intent Pipeline',
    art: 'audio',
    description: 'Production-ready real-time speech understanding system that converts audio input into structured intents using modern voice and NLP models.',
    tech: ['Python', 'NLP', 'AWS'],
    repo: 'https://github.com/kesavakantipudi/Production-Ready-Real-Time-Speech-to-Intent-Pipeline'
  },
  {
    title: 'Explainable Recommendation System',
    art: 'connections',
    description: 'Recommendation engine with SHAP-based feature attribution to make model predictions transparent and interpretable for every user.',
    tech: ['Python', 'Machine Learning', 'SHAP'],
    repo: 'https://github.com/kesavakantipudi/Explainable-Recommendation-System-with-SHAP-Based-Feature-Attribution'
  },
  {
    title: 'Multimodal RAG System',
    art: 'layers',
    description: 'Retrieval-Augmented Generation system that processes both documents and images, combining text and visual understanding for comprehensive analysis.',
    tech: ['Python', 'RAG', 'LLMs'],
    repo: 'https://github.com/kesavakantipudi/Multimodal-RAG-System-for-Document-and-Image-Analysis'
  },
  {
    title: 'Sentiment Analysis Platform',
    art: 'signals',
    description: 'End-to-end sentiment analysis platform with real-time processing, visualization, and batch analysis capabilities for social media and review data.',
    tech: ['Python', 'NLP', 'Web Dashboard'],
    repo: 'https://github.com/kesavakantipudi/Sentiment_Analysis_Platform'
  },
  {
    title: 'Variational Autoencoder Explorer',
    art: 'latent',
    description: 'PyTorch-based VAE with controllable latent space explorer. Interactive dashboard for understanding and generating data with controllable parameters.',
    tech: ['PyTorch', 'VAE', 'Visualization'],
    repo: 'https://github.com/kesavakantipudi/Variational-Autoencoder-with-a-Controllable-Latent-Space-Explorer-using-PyTorch'
  }
];
