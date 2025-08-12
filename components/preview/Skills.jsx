import React, { useContext } from "react";
import { ResumeContext } from "../../pages/builder";

const Skill = ({ title }) => {
  const { resumeData, setResumeData } = useContext(ResumeContext);

  // skills
  const handleSkill = (e, index, title) => {
    const newSkills = [
      ...resumeData.skills.find((skillType) => skillType.title === title)
        .skills,
    ];
    newSkills[index] = e.target.value;
    setResumeData((prevData) => ({
      ...prevData,
      skills: prevData.skills.map((skill) =>
        skill.title === title ? { ...skill, skills: newSkills } : skill
      ),
    }));
  };

  const skillType = resumeData.skills.find(
    (skillType) => skillType.title === title
  );

  return (
    <div className="flex-col-gap-2">
      <h2 className="section-title mb-1 border-b-2 border-gray-300 editable" contentEditable suppressContentEditableWarning>
        {title}
      </h2>
      <div className="sub-content">
        {skillType.skills.map((skill, index) => (
          <div key={index} style={{ display: 'block', margin: '0', padding: '0', lineHeight: '1.2' }}>
            <input
              type="text"
              placeholder={title}
              name={title}
              className="w-full other-input"
              value={skill}
              onChange={(e) => handleSkill(e, index, title)}
              style={{ 
                fontSize: '12px',
                fontWeight: '400',
                border: 'none',
                background: 'transparent',
                padding: '0',
                margin: '0',
                lineHeight: '1.2'
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skill;