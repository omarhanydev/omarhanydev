import { LuArrowUpRight } from "react-icons/lu";
import './WorkCard.scss'

function WorkCard({ thumbnail, name, description, tags = [], url }) {
    const Tag = url ? 'a' : 'div';
    return (
        <Tag href={url} className="work-card" target={url ? '_blank' : undefined} rel={url ? 'noreferrer' : undefined}>
            {thumbnail &&
                <div className="thumbnail">
                    {thumbnail}
                </div>
            }
            <h6 className="name">
                {name}
                {url && <LuArrowUpRight className="external" />}
            </h6>
            {tags.length > 0 &&
                <div className="tags">
                    {tags.map((t) => <span key={t} className="tag">{t}</span>)}
                </div>
            }
            <p className="description">
                {description}
            </p>
        </Tag>
    );
}

export default WorkCard;
