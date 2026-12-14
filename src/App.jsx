import { useRef } from "react"
import Header from "./components/Header/Header"
import SideProfile from "./components/SideProfile/SideProfile"
import Hero from "./components/Hero/Hero"
import Section from "./components/Section/Section"
import { Stack } from 'react-bootstrap';
import CardChip from "./components/CardChip/CardChip"
import { SiUdacity } from "react-icons/si";
import SkillsCard from "./components/SkillsCard/SkillsCard"
import WorkCard from "./components/WorkCard/WorkCard"
import Highlights from "./components/Highlights/Highlights"
import { Fade, Slide } from "react-awesome-reveal";
import './App.scss'
import { FaGithub, FaGlobe, FaBriefcase, FaLanguage } from "react-icons/fa"
import { experience, products, works, certificates } from "./content"

const certificateIcon = { udacity: <SiUdacity />, language: <FaLanguage /> };

function App() {
  const worksRef = useRef(null);
  const isMobile = window.innerWidth <= 768;

  return (
    <>
      <Header worksRef={worksRef} />
      <div className="container main-container">
        <div className="row">
          <div className="col-lg-4">
            <div className="side-profile-wrapper">
              <SideProfile />
            </div>
          </div>
          <div className="col-lg-8">
            <div className="content-wrapper">
              <Hero worksRef={worksRef} isMobile={isMobile} />
              <Slide direction="up" duration={200} triggerOnce={true}>
                <Fade direction="up" delay={isMobile ? 0 : 1800} duration={isMobile ? 1000 : 1500} triggerOnce={true}>
                  <article>
                    <hr />
                    <Section title='Highlights'>
                      <Highlights />
                    </Section>
                    <hr />
                    <Section title='Experience'>
                      <Stack direction="vertical" gap={2}>
                        {experience.map((job) => (
                          <CardChip
                            key={job.title + job.dates}
                            icon={job.logo ? <img src={job.logo} alt={job.company} /> : <FaBriefcase />}
                            title={job.title}
                            subtitle={job.company}
                            meta={job.dates}
                          />
                        ))}
                      </Stack>
                    </Section>
                    <hr />
                    <Section title='Selected Work' ref={worksRef}>
                      <h6 className="works-subtitle">Products I build and lead</h6>
                      <div className="row g-2 pb-4">
                        {products.map((p) => (
                          <div className="col-lg-6" key={p.name + p.subtitle}>
                            <CardChip icon={<FaGlobe />} title={p.name} subtitle={p.subtitle} url={p.url} />
                          </div>
                        ))}
                      </div>
                      <h6 className="works-subtitle">Projects</h6>
                      <div className="row g-3 pb-4">
                        {works.map((w) => (
                          <div className="col-md-6" key={w.name}>
                            <WorkCard
                              thumbnail={<img src={w.image} alt={w.name} loading="lazy" />}
                              name={w.name}
                              description={w.description}
                              tags={w.tags}
                              url={w.url}
                            />
                          </div>
                        ))}
                      </div>
                      <CardChip icon={<FaGithub />} title='39 archived client projects' subtitle='WordPress, WooCommerce, OpenCart, Vue.js' url='https://github.com/omarhanydev/archived-projects/' />
                    </Section>
                    <hr />
                    <Section title='Skills'>
                      <SkillsCard />
                    </Section>
                    <hr />
                    <Section title='Certificates'>
                      <Stack direction="vertical" gap={2}>
                        {certificates.map((c) => (
                          <CardChip key={c.title} icon={certificateIcon[c.kind]} title={c.title} subtitle={c.subtitle} meta={c.meta} url={c.url} />
                        ))}
                      </Stack>
                    </Section>
                  </article>
                </Fade>
              </Slide>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
