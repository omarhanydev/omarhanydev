import { Button, Stack } from 'react-bootstrap';
import { Fade, Slide } from "react-awesome-reveal";
import { useWindowScroll } from "@uidotdev/usehooks";
import { heroLines, stats, profile } from '../../content';
import './Hero.scss';

function Hero({ worksRef, isMobile }) {
    const [, scrollTo] = useWindowScroll();
    const goToWork = () => scrollTo({ left: 0, top: worksRef.current.getBoundingClientRect().top + window.pageYOffset - 70, behavior: "smooth" });

    return <>
        <section className="hero-section">
            <Fade triggerOnce={true}>
                <h3 className='d-block d-lg-none'>{heroLines.join(' ')}</h3>
            </Fade>
            <h3 className='d-none d-lg-block'>
                {heroLines.map((line, i) => (
                    <Fade key={line} cascade damping={0.03} triggerOnce={true} delay={i * 500}>
                        {line}
                    </Fade>
                ))}
            </h3>
            <Slide direction="up" duration={200} triggerOnce={true}>
                <Fade direction="up" delay={isMobile ? 0 : 1600} duration={1000} triggerOnce={true}>
                    <div className="stats">
                        {stats.map((s) => (
                            <div className="stat" key={s.label}>
                                <div className="value">{s.value}</div>
                                <div className="label">{s.label}</div>
                            </div>
                        ))}
                    </div>
                    <Stack className="actions" direction="horizontal" gap={2}>
                        <Button href={`mailto:${profile.email}`} className='button-primary' variant={null}>
                            Talk with me
                        </Button>
                        <Button className='button-secondary' onClick={goToWork} variant={null}>
                            See my work
                        </Button>
                    </Stack>
                </Fade>
            </Slide>
        </section>
    </>
}

export default Hero;
