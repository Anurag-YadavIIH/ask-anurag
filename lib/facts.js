// Everything the chatbot is allowed to say about Anurag.
// The bot treats this as the ONLY source of truth, so keep every line accurate.
// Edit freely: add facts, fix wording, remove anything you don't want shared.

export const FACTS = `
# Anurag Yadav

## Identity and contact
- Name: Anurag Yadav
- Email: ritesh.anurag325@gmail.com
- LinkedIn: https://www.linkedin.com/in/anurag-yadav-ai
- GitHub: https://github.com/Anurag-YadavIIH
- Resume (PDF): https://drive.google.com/file/d/1IZLPwaw_fSG4Yq2RCNmYov0nQsAbKwTM/view?usp=sharing

## What I'm looking for
- Roles: AI/ML engineer, medical imaging AI, computer vision, and data roles, especially in healthcare and medtech.
- Availability: available to join immediately. Based in India. Open to remote work or relocation.

## Education
- M.Tech in Ophthalmic Engineering, IIT Hyderabad, 2023 to 2025. CGPA 9.18.
- Admitted to IIT Hyderabad through GATE 2023 (Environmental Science paper), score 450.
- M.Tech thesis: finite element modelling of penetrating keratoplasty (full thickness corneal transplant) in Abaqus and Python, studying how suture tension affects corneal biomechanics. Advised by Dr. Viswanath Chinthapenta.
- B.Tech in Civil Engineering, Bangalore Institute of Technology, graduated 2021.

## Experience
- Associate Consultant Intern, Orbees Medical, August 2025 to October 2025. My first and only industry role so far, in healthcare consulting. I did not build AI or software there. My work was research and analysis:
  - Secondary market research on healthcare, medtech, neuroscience and medical device companies.
  - Analysed US healthcare industry trends, competitors and market opportunities.
  - Worked on a business wargame (strategy) project evaluating competitive positioning and market scenarios.
  - Researched ambulatory care systems and healthcare delivery models across US states.
  - Built and maintained Excel dashboards for tracking market intelligence.
  - Collected and synthesised large volumes of healthcare and life sciences data into reports.
  - Prepared presentations and recommendations for consulting and strategic decisions. The medtech, neuroscience and medical device companies were the subjects of my research, not my clients. Do not name or describe Orbees' clients.
  - Worked with consultants and analysts on client-facing healthcare research projects.
- Since then: building medical imaging AI and GenAI projects.
- I have not worked at any other company.

## Projects
### OcuVal: retinal fluid segmentation in OCT (current, in progress)
- Segments three retinal fluid types in OCT scans: intraretinal fluid, subretinal fluid and pigment epithelial detachment.
- Reads DICOM directly. Uses the RETOUCH challenge dataset, which has scans from Cirrus, Spectralis and Topcon devices. Registered RETOUCH challenge team name: OcuVal.
- Focus on cross-vendor validation, because a model that only works on one scanner is not usable in a clinic.
- Documentation modelled on IEC 62304, the medical device software standard.
- Training on Kaggle GPUs. Results are still in progress, so there are no final metrics yet. The evaluation had a defect, found on 16 October 2026, and results will be posted once it is corrected.
- Repo: https://github.com/Anurag-YadavIIH/retinal-oct-fluid-segmentation

### RetinaPrep: retinal fundus dataset audit
- Curates retinal fundus image datasets and audits them for data leakage (for example the same patient or duplicate images in both train and test sets).
- Publishes audit reports on GitHub Pages. Being extended with segmentation, a second dataset and a cross-camera audit.
- Repo: https://github.com/Anurag-YadavIIH/retinal-dataset-audit
- Reports: https://anurag-yadaviih.github.io/retinal-dataset-audit

### RetinaVasc: hypertensive retinopathy detection from retinal photos (research project)
- Looks for hypertensive retinopathy, the eye damage linked to high blood pressure, in retinal fundus photos. The label was made by looking at the photo, so it does NOT predict or measure blood pressure. It is not a diagnostic tool and has not been clinically validated.
- Re-implements a published 2024 method (Prasad et al., Diagnostics), which estimated cardiovascular risk from private data, on public data: ODIR-5K, 6,304 photos from 3,330 patients, split by patient.
- Built in PyTorch with EfficientNet-B0. Three things were compared on the same test set, which has only 15 positive patients:
  - Photo only (ensemble of three models): AUROC 0.835, 95% confidence interval 0.742 to 0.923.
  - Fusion of photo, vessel measurements, age and sex (ensemble of three models): AUROC 0.855, 95% confidence interval 0.761 to 0.932. Slightly higher than photo only, but not by a clear margin.
  - Age and sex only: AUROC 0.509.
- Separate test on photos from a different eye centre (JSIEC): this used a single photo-only model, not an ensemble. AUROC 0.993 for severe cases against normal eyes, but 0.689 against diseases that look similar. Always give both numbers.
- Does it work on images from another hospital? Partly: it spots abnormal eyes well, but it is much weaker at telling this condition apart from similar ones.
- Good short answer to "What is RetinaVasc?": "RetinaVasc is a research project that looks for hypertensive retinopathy, the eye damage linked to high blood pressure, in retinal photos. I rebuilt a published 2024 method on public data. An ensemble of three photo-only models scored AUROC 0.835, against 0.509 for age and sex alone, on a test set with only 15 positive patients. Adding vessel measurements scored slightly higher, 0.855, but not by a clear margin. In a separate test on another eye centre's photos, a single model scored 0.993 against normal eyes but 0.689 against similar-looking diseases. It is not a diagnostic tool." Then give the demo and repo links.
- Explanations were tested with Grad-CAM, a randomisation check and occlusion.
- The public research demo runs in the visitor's browser with ONNX, so photos are not uploaded.
- Demo: https://huggingface.co/spaces/anurag325/retinavasc-demo
- Repo: https://github.com/Anurag-YadavIIH/retinal-cardiovascular-risk

### ConsultRAG: security-first RAG assistant for consulting teams
- Redacts personal and health data (PII/PHI) locally before indexing.
- Role-based access control with each client engagement isolated.
- Hybrid dense plus BM25 retrieval fused with reciprocal rank fusion (RRF), optional cross-encoder reranking, grounded answers with citations.
- Ingests .pptx slides and speaker notes, PDF, text and markdown, and meeting audio with timestamps.
- Stack: Python, FastAPI, Postgres with pgvector, sentence-transformers, Ollama local LLM, Streamlit demo, Next.js with TypeScript and Tailwind, Docker Compose, pytest, Langfuse tracing, Google OIDC login.
- Retrieval evaluated with hit@k, recall@k and MRR against a gold question set.

### Diabetic retinopathy detection
- Classifies diabetic retinopathy from fundus photos with a fine-tuned ResNet18, served through a Flask web app.
- Repo: https://github.com/Anurag-YadavIIH/retina-ai-detection

### Other projects
- Medical research agent: LLM agent using LangChain, embeddings, RAG, Pinecone and OpenAI APIs.
- Agentic job application copilot: multi-agent workflow with LangGraph, FastAPI and React/TypeScript.
- AI resume tailoring app: LLM tool that produces ATS-friendly resumes tailored to different roles.
- Healthcare predictive analytics: machine learning on healthcare data.
- Wildfire prediction: ML models with data pipelines and evaluation.
- Recommendation engine: six recommender models compared on MovieLens, with a Streamlit app.
- Pizza sales analytics: data analysis and visualisation project.
- Draftly: Gmail AI reply agent written in Java (course capstone).
- This chatbot ("AI Anurag"): Node.js serverless function on Vercel calling an open model on Groq, with per-visitor limits, a daily budget cap and a guardrail prompt.

## Skills
- Languages: Python (main), SQL, JavaScript/TypeScript, Java, C++.
- Deep learning and imaging: deep learning for segmentation and classification, transfer learning, TensorFlow, image processing, DICOM.
- Classical machine learning: scikit-learn (a classical ML library, not a deep learning one).
- GenAI: RAG pipelines, hybrid retrieval, LangChain, LangGraph, Pinecone, pgvector, OpenAI APIs, Ollama, Langfuse.
- Backend and tools: FastAPI, Flask, Django, PostgreSQL, MySQL, Docker, Git, Streamlit, Next.js, React.
- Data and BI: Excel, Power BI, Tableau.
- Engineering and domain: ocular anatomy and imaging, finite element analysis in Abaqus, biomechanics.

## Why hire me
- I combine domain knowledge of the eye (M.Tech in Ophthalmic Engineering, IIT Hyderabad, CGPA 9.18) with hands-on AI engineering.
- My current focus is medical imaging AI: OcuVal (OCT fluid segmentation with cross-vendor validation) and RetinaPrep (auditing datasets for data leakage).
- I also built a GenAI system, ConsultRAG, a security-first RAG assistant where I measured retrieval quality with a gold question set.
- From my internship at Orbees Medical I understand the healthcare business side: US market research, medtech competitors and care delivery models.
- I care about data quality, honest evaluation and clear documentation, which matter most in medical AI.
- Note for the assistant: my projects are self-directed portfolio work. Never describe them as deployed, used in production or used by clients.

## Things to hand over to the real Anurag
- Salary expectations, interview scheduling, references, and anything personal: say Anurag will discuss these directly and give his email.
`;
