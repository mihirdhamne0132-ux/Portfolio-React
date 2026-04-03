import React from "react";

const skills = ["HTML", "CSS", "JavaScript", "React", "Java", "Bootstrap"];

function Skills() {
  return (
    <section id="skills" className="py-5 bg-light">
      <div className="container text-center">
        <h2>Skills</h2>
        <div className="row">
          {skills.map((skill, index) => (
            <div className="col-md-4 mt-3" key={index}>
              <div className="card p-3 shadow">{skill}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;