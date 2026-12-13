import { highlights } from '../../content';
import './Highlights.scss';

function Highlights() {
    return (
        <div className="row g-3 highlights">
            {highlights.map((h) => (
                <div className="col-md-6" key={h.title}>
                    <div className="highlight-card">
                        <div className="metric">{h.metric}</div>
                        <h6 className="title">{h.title}</h6>
                        <p className="text">{h.text}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default Highlights;
