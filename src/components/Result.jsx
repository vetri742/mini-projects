function Result({ result }) {
  return (
    <div className="card result">
     <h2>Resume Analysis Result</h2>
     

<div className="score-circle">
  <svg width="140" height="140">
    <circle
      cx="70"
      cy="70"
      r="60"
      stroke="rgba(255,255,255,0.2)"
      strokeWidth="10"
      fill="none"
    />
    <circle
      cx="70"
      cy="70"
      r="60"
      stroke="#00e676"
      strokeWidth="10"
      fill="none"
      strokeDasharray="377"
      strokeDashoffset={377 - (377 * result.score) / 100}
      strokeLinecap="round"
    />
  </svg>

  <div className="score-text">
    {result.score}%
    <span>Match</span>
  </div>
</div>




      <h3>Matched Skills</h3>
      <div className="skills">
        {result.matchedSkills.map((skill) => (
          <span className="skill" key={skill}>
            {skill}
          </span>
        ))}
      </div>

      <h3>Skills to Improve</h3>
      <div className="skills">
        {result.missingSkills.map((skill) => (
          <span className="skill missing" key={skill}>
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default Result;                            