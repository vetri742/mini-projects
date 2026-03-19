import { useState } from "react";
import Result from "./Result";
import * as pdfjsLib from "pdfjs-dist";
import pdfWorker from "pdfjs-dist/build/pdf.worker?url";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

function ResumeUpload() {
  const [result, setResult] = useState(null);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const analyzeResume = async () => {
    if (!file) {
      alert("Please upload a PDF resume");
      return;
    }

    setLoading(true);

    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

    let resumeText = "";

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      const pageText = content.items.map((item) => item.str).join(" ");
      resumeText += pageText + " ";
    }

    // RULE-BASED AI ANALYSIS
    const skills = ["HTML", "CSS", "JavaScript", "React", "Python", "SQL","NodeJS"];
    const matchedSkills = [];
    const missingSkills = [];

    skills.forEach((skill) => {
      if (resumeText.toLowerCase().includes(skill.toLowerCase())) {
        matchedSkills.push(skill);
      } else {
        missingSkills.push(skill);
      }
    });

    const score = Math.round(
      (matchedSkills.length / skills.length) * 100
    );

    setResult({
      score,
      matchedSkills,
      missingSkills,
    });

    setLoading(false);
  };

  if (result) {
    return <Result result={result} />;
  }

  return (
    <div className="card">
      <h2>AI Resume Analyzer</h2>

    <label className="file-upload">
  <input
    type="file"
    accept=".pdf"
    onChange={handleFileChange}
  />
  <span>
    {file ? file.name : "📄 Click or drag your resume (PDF only)"}
  </span>
</label>

      <button onClick={analyzeResume}>
        {loading ? "Analyzing..." : "Analyze Resume"}
      </button>
    </div>
  );
}

export default ResumeUpload;