import Accordion from "../accordian/Accordion";
import "./Projects.css";

function Projects() {
  const projectsData = [
    {
      title: "nuGPT",
      content: (
        <div role="region" aria-label="nuGPT project details">
          <p>Northeastern University</p>
          <p>May 2024 - Aug 2024</p>
          <ul role="list" aria-label="Project achievements">
            <li>Built a highly responsive interface with React and Material-UI, fully optimized for desktop and mobile use. Added chat history, pinned chats, and both light and dark themes for a more user-friendly experience.</li>
            <li>Integrated Meta Llama3 for natural language understanding and LlamaIndex to efficiently manage data.</li>
            <li>Used the Chroma vector database to enable fast and accurate information retrieval.</li>
            <li>Deployed Docker for containerization, ensuring smooth deployment across environments.</li>
          </ul>
          <h4 id="nugpt-skills">Skills:</h4>
          <p aria-labelledby="nugpt-skills">PyTorch, Python, Deep Learning, Machine Learning Frameworks, Model Deployment, FastAPI, JavaScript, React.js, JSON, Cloud Computing, Docker</p>
        </div>
      )
    },
    {
      title: "Woof! Pet care App",
      content: (
        <div role="region" aria-label="Woof Pet care App project details">
          <p>Northeastern University</p>
          <p>Sep 2024 - Oct 2024</p>
          <ul role="list" aria-label="Project achievements">
            <li>Built high-fidelity prototypes for a comprehensive dog adoption application using Figma</li>
            <li>Designed intuitive user flows for adoption processes, shelter services, and pet sitter matching</li>
            <li>Created interactive wireframes showcasing key features including pet profiles, adoption status tracking, and scheduling</li>
            <li>Developed a cohesive design system ensuring consistent user experience across all app sections</li>
            <li>Conducted user research and incorporated feedback to optimize the adoption journey</li>
          </ul>
          <h4 id="woof-skills">Skills:</h4>
          <p aria-labelledby="woof-skills">Figma, User Experience, UI/UX</p>
        </div>
      )
    },
    {
      title: "Amazon Social App",
      content: (
        <div role="region" aria-label="Amazon Social App project details">
          <p>Northeastern University</p>
          <p>Nov 2024 - Dec 2024</p>
          <ul role="list" aria-label="Project achievements">
            <li>Designed a social media integration feature for Amazon's shopping platform using Figma</li>
            <li>Created user flows for social sharing, product recommendations, and community engagement</li>
            <li>Developed interactive prototypes for features like user profiles, social feeds, and product discussions</li>
            <li>Implemented a review sharing system allowing users to connect and share shopping experiences</li>
            <li>Designed an engagement system including likes, comments, and product sharing capabilities</li>
          </ul>
          <h4 id="amazon-skills">Skills:</h4>
          <p aria-labelledby="amazon-skills">Figma, User Experience, UI/UX</p>
        </div>
      )
    },
    {
      title: "Water Potability Testing",
      content: (
        <div role="region" aria-label="Water Potability Testing project details">
          <p>Northeastern University</p>
          <p>Sep 2023 - Nov 2023</p>
          <ul role="list" aria-label="Project achievements">
            <li>Conducted exploratory data analysis to find relationships among variables and patterns using density plots, box plots and correlation plots.</li>
            <li>Deployed machine learning models like Naïve Bayes, random forest, K-NN, decision trees using python libraries like NumPy, pandas, scikit-learn resulting in accuracy of 83% in predicting the water quality.</li>
          </ul>
          <h4 id="water-skills">Skills:</h4>
          <p aria-labelledby="water-skills">Python, Matplotlib, NumPy, Pandas, Scikit-Learn</p>
        </div>
      )
    },
    {
      title: "Image Management Tool",
      content: (
        <div role="region" aria-label="Image Management Tool project details">
          <p>Northeastern University</p>
          <p>Sep 2023 - Dec 2023</p>
          <ul role="list" aria-label="Project achievements">
            <li>Developed a robust JavaFX GUI with OOP principles enabling image upload, dynamic thumbnail display, and key property presentation through Image IO for format conversion.</li>
            <li>Implemented Image IO for versatile image format conversion and crafted a user-friendly interface to streamline and enhance the image download experience.</li>
          </ul>
          <h4 id="image-skills">Skills:</h4>
          <p aria-labelledby="image-skills">JavaFX, Object-Oriented Programming (OOP), Java</p>
        </div>
      )
    },
    {
      title: "Fine Tuning LLM",
      content: (
        <div role="region" aria-label="Fine Tuning LLM project details">
          <p>Northeastern University</p>
          <p>Jan 2024 - Apr 2024</p>
          <ul role="list" aria-label="Project achievements">
            <li>Fine-tuned LLaMA-2 7B with OpenAssistant-Guanaco dataset. Enhanced model quality with curated instructions from LIMA dataset.</li>
            <li>Generated and uploaded Preference Dataset using Mistral-7B-Instruct-v0.2 and PairRM. Fine-tuned LLaMA-2 with DPO, comparing model completions and uploading PEFT adapter.</li>
            <li>Created an LLM-based research agent to break down topics, expand queries, search information, and generate improved summaries.</li>
          </ul>
          <h4 id="llm-skills">Skills:</h4>
          <p aria-labelledby="llm-skills">Deep Learning, PyTorch, ML, Hugging Face, PairRM, Transformers</p>
        </div>
      )
    }
  ];

  return (
    <div
      className="projects-content"
      role="main"
      aria-label="Projects section"
    >
      <h2
        className="title"
        id="projects-title"
      >
        My Projects
      </h2>
      <Accordion
        items={projectsData}
        aria-labelledby="projects-title"
      />
    </div>
  );
}

export default Projects;