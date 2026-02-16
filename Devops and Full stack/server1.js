const express = require("express");
const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Vikas Resume</title>

      <style>
        body {
          margin: 0;
          padding: 0;
          font-family: Arial, sans-serif;
          background: #0f172a;
          color: white;
          display: flex;
          justify-content: center;
          padding: 40px 15px;
        }

        .resume {
          width: 900px;
          background: #1e293b;
          padding: 35px;
          border-radius: 18px;
          box-shadow: 0px 0px 18px rgba(0, 0, 0, 0.5);
        }

        h1 {
          margin: 0;
          font-size: 36px;
        }

        .subtitle {
          margin-top: 6px;
          color: #cbd5e1;
          font-size: 16px;
        }

        .contact {
          margin-top: 15px;
          padding: 15px;
          background: #334155;
          border-radius: 12px;
          display: flex;
          flex-wrap: wrap;
          gap: 15px;
          font-size: 15px;
        }

        .contact a {
          color: #22c55e;
          text-decoration: none;
          font-weight: bold;
        }

        .section {
          margin-top: 25px;
        }

        .section h2 {
          font-size: 22px;
          margin-bottom: 10px;
          border-left: 5px solid #22c55e;
          padding-left: 10px;
        }

        ul {
          margin: 0;
          padding-left: 20px;
          color: #cbd5e1;
          line-height: 1.6;
        }

        .box {
          background: #334155;
          padding: 15px;
          border-radius: 12px;
          margin-top: 10px;
        }

        .project-title {
          font-weight: bold;
          font-size: 17px;
          color: #ffffff;
        }

        .project-desc {
          margin-top: 5px;
          color: #cbd5e1;
        }

        .skills {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 10px;
        }

        .skill {
          background: #22c55e;
          color: black;
          padding: 8px 12px;
          border-radius: 25px;
          font-size: 14px;
          font-weight: bold;
        }

        footer {
          text-align: center;
          margin-top: 30px;
          color: #94a3b8;
          font-size: 14px;
        }
      </style>
    </head>

    <body>
      <div class="resume">

        <!-- HEADER -->
        <h1>THANGALLAPALLY VIKAS</h1>
        <div class="subtitle">B.Tech CSE (AI & ML) | AI/ML & Software Development</div>

        <!-- CONTACT -->
        <div class="contact">
          <span>📧 Email: vikasthangallapally.8380@gmail.com</span>
          <span>📞 Phone: +91-9505634429</span>
          <span>💻 GitHub: <a href="https://github.com/VikasThangallapally" target="_blank">VikasThangallapally</a></span>
          <span>🔗 LinkedIn: <a href="https://linkedin.com/in/vikas-thangallapally" target="_blank">vikas-thangallapally</a></span>
        </div>

        <!-- OBJECTIVE -->
        <div class="section">
          <h2>Objective</h2>
          <div class="box">
            <p style="margin:0; color:#cbd5e1; line-height:1.6;">
              To secure a challenging role where I can apply and enhance my technical skills in Artificial Intelligence,
              Machine Learning, and software development while contributing to data-driven and scalable solutions.
            </p>
          </div>
        </div>

        <!-- EDUCATION -->
        <div class="section">
          <h2>Education</h2>
          <div class="box">
            <ul>
              <li><b>B.Tech – CSE (AI & ML)</b>, SR University, Warangal — <b>2023–2027 (Pursuing)</b></li>
              <li><b>Intermediate</b>, MJPTBCWRJC Boys, Venkatapur, Mulugu — <b>90.0%</b> (2021–2023)</li>
              <li><b>SSC</b>, ZPHS Gorlaveedu, Bhupalpally — <b>CGPA: 10.0</b> (2021)</li>
            </ul>
          </div>
        </div>

        <!-- TECHNICAL SKILLS -->
        <div class="section">
          <h2>Technical Skills</h2>

          <div class="box">
            <ul>
              <li><b>Languages:</b> Python, C</li>
              <li><b>Python Libraries:</b> NumPy, Pandas, Scikit-learn, TensorFlow, Keras, PyTorch, OpenCV, Matplotlib, Seaborn</li>
              <li><b>Web Technologies:</b> HTML, CSS, JavaScript</li>
              <li><b>Tools:</b> VS Code, Google Colab, Git, GitHub</li>
              <li><b>Database:</b> MySQL</li>
            </ul>
          </div>
        </div>

        <!-- TECHNICAL ACTIVITIES -->
        <div class="section">
          <h2>Technical Activities</h2>
          <div class="box">
            <ul>
              <li>Participated in ACM Blockchain event.</li>
              <li>Hackathon participant — SR UNIVERSITY.</li>
              <li>Attended AI & ML Workshops — LINKEDIN.</li>
            </ul>
          </div>
        </div>

        <!-- PROJECTS -->
        <div class="section">
          <h2>Projects</h2>

          <div class="box">
            <div class="project-title">Brain Tumor Detection</div>
            <div class="project-desc">
              Developed and optimized an explainable CNN-based deep learning model for brain tumor classification from MRI scans,
              focusing on inference efficiency and performance evaluation.
            </div>
          </div>

          <div class="box">
            <div class="project-title">Neuro Assist ChatBot</div>
            <div class="project-desc">
              Developed NeuroAssist, an AI-powered chatbot providing interpretable MRI-based brain tumor analysis
              to enhance clinical decision support.
            </div>
          </div>

          <div class="box">
            <div class="project-title">Blood Group Detection</div>
            <div class="project-desc">
              Developed a deep learning model to detect and classify human blood groups using fingerprint images.
            </div>
          </div>

          <div class="box">
            <div class="project-title">E-Commerce Platform</div>
            <div class="project-desc">
              This e-commerce platform is designed for Customers and Admins to handle shopping and management functionalities.
            </div>
          </div>
        </div>

        <!-- MODEL OPTIMIZATION -->
        <div class="section">
          <h2>Model Optimization Experience</h2>
          <div class="box">
            <ul>
              <li>Designed and optimized deep learning models using lightweight CNN architectures to achieve faster inference and improved computational efficiency.</li>
              <li>Evaluated model performance using accuracy, latency, and memory consumption metrics to ensure balanced and efficient model execution.</li>
            </ul>
          </div>
        </div>

        <!-- INTERNSHIPS -->
        <div class="section">
          <h2>Internships</h2>
          <div class="box">
            <ul>
              <li><b>Oasis Infobyte:</b> Data Science Intern (Car price, Email spam, Sales prediction) (June 2024 - July 2024)</li>
              <li><b>Prodigy Infotech:</b> Machine Learning Intern (House price, Retail analysis) (May 2024 - June 2024)</li>
              <li><b>Code Alpha:</b> Frontend Development Intern (Music Player using JavaScript, Image Gallery) (September 2025 - October 2025)</li>
              <li><b>Codec Technology:</b> Artificial Intelligence Intern (Stock Price Prediction, Handwritten Digit Recognizer) (August 2025 - September 2025)</li>
            </ul>
          </div>
        </div>

        <!-- CERTIFICATIONS -->
        <div class="section">
          <h2>Certifications</h2>
          <div class="box">
            <ul>
              <li>Microsoft Azure AI Fundamentals — Microsoft</li>
              <li>CISCO Certification of Completion</li>
              <li>Google Cloud Gen-AI — EDU Skills</li>
              <li>Data Science — Oasis Infobyte</li>
              <li>ML with Python — Prodigy Infotech</li>
              <li>Artificial Intelligence — Codec Technology AICTE</li>
              <li>Frontend Development — Code Alpha</li>
            </ul>
          </div>
        </div>

        <!-- ACHIEVEMENTS -->
        <div class="section">
          <h2>Achievements</h2>
          <div class="box">
            <ul>
              <li>Runner up — Smart India Hackathon (SIH) 2024</li>
              <li>Letter of Recommendation (LOR) from Oasis Infobyte</li>
              <li>Topper’s Award for Academic Excellence — 2024-25</li>
            </ul>
          </div>
        </div>

        <!-- PUBLICATIONS -->
        <div class="section">
          <h2>Publications</h2>
          <div class="box">
            <ul>
              <li><b>Patent:</b> “Anti-Drowsiness Driver Alert System” (Published)</li>
            </ul>
          </div>
        </div>

        <footer>
          © 2026 | Resume Website using Express.js
        </footer>
      </div>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
