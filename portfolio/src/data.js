export const me = { email:'shreyashinde94411@gmail.com', github:'https://github.com/ShreyaShinde635', linkedin:'https://www.linkedin.com/in/shreyashinde-cse/' }
const gh = r => ['GitHub repository', `${me.github}/${r}`]
export const projects = [
 { id:'mergesafe', name:'MergeSafe', title:'Duplicate-Safe Incremental Data Merging',
   text:'A Python data processing project that identifies duplicate records and supports safer incremental merging with exact and fuzzy matching.',
   problem:'Merging new data can silently create duplicate records.', solution:'Match records exactly and by similarity, and quarantine likely duplicates.',
   stack:['Python','Pandas','RapidFuzz','FastAPI','SQLite'],
   features:['CSV ingestion and validation','Exact and fuzzy duplicate detection','Similarity scoring','Incremental merge analysis','Quarantine of potential duplicates','Batch history and data lineage'],
   flow:['CSV upload','Validate','Match','Quarantine','History'],
   links:[gh('MergeSafe'),['Backend API','https://mergesafe-vwk3.onrender.com'],['API documentation','https://mergesafe-vwk3.onrender.com/docs']],
   note:'The Render link is a backend API, not a full web app. It may be slow to respond at first.' },
 { id:'delivery', name:'Amazon Flex Delivery Analytics', title:'Delivery Analytics Dashboard',
   text:'Explores Amazon delivery datasets to understand delivery operations, station performance and travel-time patterns.',
   problem:'Large delivery datasets are hard to interpret in raw form.', solution:'Clean and load the data, query it with SQL and show results in Streamlit.',
   stack:['Python','Pandas','SQL','Streamlit','SQLite'],
   features:['Delivery dataset analysis','Station performance analysis','Travel-time analysis','Data cleaning and transformation','Analytical summaries','Interactive dashboard'],
   flow:['Datasets','Clean','SQLite','SQL analysis','Dashboard'], links:[gh('Delivery-Analytics-Dashboard')] },
 { id:'smartspend', name:'SmartSpend', title:'Credit Card Statement Analyser', beta:true,
   text:'Extracts transactions from PDF credit card statements, categorises expenses and presents spending insights.',
   problem:'Statements make spending patterns hard to see.', solution:'Read the PDF (OCR for image files), group spending and let the user correct rows.',
   stack:['Python','Streamlit','Pandas','PyMuPDF','Tesseract OCR'],
   features:['PDF statement processing','Transaction extraction','Merchant-based categories','Spending summaries','Repeat-merchant identification','Dashboard and CSV export'],
   flow:['PDF','Extract','Categorise','Review','Dashboard'], links:[['Live demo','https://smartspend-9k8jgzagwv4v4s8th8pr5p.streamlit.app/']],
   note:'Beta, looking for testers. Extraction can be wrong and is not financial-grade verification. Demo Data is available if you prefer not to upload a statement.' },
 { id:'trust', name:'AI Trust & Safety Platform', title:'AI-Powered Product Authenticity Analysis',
   text:'Assists with product authenticity checks and counterfeit-risk analysis using product details, images and Google Gemini.',
   problem:'Counterfeit and misleading listings are slow to check by hand at scale.', solution:'Analyse details and images with Gemini, then show a score, risk level and explanation.',
   stack:['React','Vite','JavaScript','Axios','React Router','Python','FastAPI','SQLAlchemy','Pydantic','SQLite','Gemini API'],
   features:['Registration and login with password hashing','Add and view products','Image upload','Gemini text and image analysis','Authenticity score and explanation','Risk levels: Safe, Medium Risk, High Risk, Pending'],
   flow:['Register','Login','Upload product','Gemini analysis','Score and risk','Results'], links:[gh('ai-trust-safety-platform')],
   examples:['Samsung Galaxy S25: score 95, Safe','Another product: score 45, Medium Risk'],
   future:['Search and filtering','Larger counterfeit datasets','ML classification models','Cloud database and image storage','Admin dashboard','Seller risk scoring','Analytics and automated reports','Advanced AI explanations'],
   note:'Scores are AI risk estimates, not proof or certification that a product is genuine.' }
]
export const skills = {
 'Programming languages':['Python','C','JavaScript','SQL'], 'Frontend':['React','HTML','CSS','Vite'], 'Backend':['FastAPI','REST APIs','Python backend fundamentals'],
 'Databases':['MySQL','MongoDB','SQLite'], 'Data analytics and AI':['Pandas','NumPy','OpenCV','Data processing','AI integration'],
 'Tools':['Git','GitHub','Visual Studio Code','Google Colab'], 'CS fundamentals':['Data structures and algorithms','Object-oriented programming','Database management systems']
}
