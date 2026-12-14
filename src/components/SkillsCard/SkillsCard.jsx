import { skills } from '../../content';
import './SkillsCard.scss'

function SkillsCard() {
    return (
        <div className="card bg-white p-4 skills-card">
            {skills.map((s, i) => (
                <div key={s.group} className={i < skills.length - 1 ? 'mb-3 pb-3 skills-group' : ''}>
                    <h6 className="mb-2"><strong>{s.group}</strong></h6>
                    <div className="d-flex align-items-center flex-wrap gap-2">
                        {s.items.map((item) => (
                            <span key={item} className="badge text-body-secondary border border-dark">{item}</span>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

export default SkillsCard;
