/* =============================================================
   SKILLS: icon grid grouped by area (inside About).
   Each tile animates on hover. Edit the list in content/skills.ts.
   ============================================================= */
import { skillGroups } from "../../content";
import { SkillIcon } from "../../components/Icons";
import "./Skills.css";

export function Skills() {
  return (
    <div className="sub" id="skills">
      <h3 className="sub__title reveal"><span className="mono dim">02.</span> Skills &amp; technologies</h3>

      <div className="skills">
        {skillGroups.map((group) => (
          <div className="skills__group reveal" key={group.group}>
            <h4 className="mono">{group.group}</h4>

            <ul className="skills__grid">
              {group.items.map((skill) => (
                <li className="skill" key={skill.id}>
                  <SkillIcon id={skill.id} />
                  <span className="skill__name">{skill.label}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
