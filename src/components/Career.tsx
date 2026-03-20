import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My Education <span>&</span>
          <br /> Academic Journey
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>10th Standard</h4>
                <h5>CBSE</h5>
              </div>
              <h3>2022</h3>
            </div>
            <p>
              Completed basic education with a strong foundation in science and mathematics.
              Developed an early interest in problem-solving and programming logic.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>12th Standard</h4>
                <h5>BSEB</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Focused on science, mathematics, and technology.
              Began exploring introductory web development and software engineering concepts.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Sc. (Hons.) CS & AI | Aspiring AI Developer</h4>
                <h5>Currently Pursuing</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Studying core engineering subjects, focusing on web development, AI-based projects,
              and building impactful digital solutions. Active in tech projects and learning
              modern web frameworks.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
