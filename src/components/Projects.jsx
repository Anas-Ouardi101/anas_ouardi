import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';

const projects = [
    {
        id: 1,
        title: "project alpha",
        desc: "a clean, minimalist visualization platform using three.js and react. highly interactive.",
        tech: ["react", "three.js", "framer motion"],
        demo: "#",
        github: "#"
    },
    {
        id: 2,
        title: "quiet e-commerce",
        desc: "a calm, distraction-free storefront with smooth transitions and subtle aesthetics.",
        tech: ["next.js", "zustand", "tailwind"],
        demo: "#",
        github: "#"
    },
    {
        id: 3,
        title: "pastel dashboard",
        desc: "analytics dashboard with gentle charts and soft data visualization.",
        tech: ["react", "d3.js", "vite"],
        demo: "#",
        github: "#"
    },
    {
        id: 4,
        title: "sketchbook blog",
        desc: "a markdown-powered personal blog decorated with sketchy typography.",
        tech: ["gatsby", "graphql", "css"],
        demo: "#",
        github: "#"
    }
];

const Projects = () => {
    return (
        <section id="projects" className="container">
            <motion.h2
                className="section-title"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease: [0.25, 0.8, 0.25, 1] }}
            >
                selected works.
            </motion.h2>

            <div className="projects-grid">
                {projects.map((project, index) => (
                    <motion.div
                        key={project.id}
                        className="project-card"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.8, delay: index * 0.1, ease: [0.25, 0.8, 0.25, 1] }}
                    >
                        <div className="project-content">
                            <h3 className="project-title">{project.title}</h3>
                            <p className="project-desc">{project.desc}</p>

                            <div className="project-tech">
                                {project.tech.map((t, i) => (
                                    <span key={i} className="tech-tag">{t}</span>
                                ))}
                            </div>

                            <div className="project-links">
                                <a href={project.github} target="_blank" rel="noopener noreferrer">
                                    <Github size={16} /> source
                                </a>
                                <a href={project.demo} target="_blank" rel="noopener noreferrer">
                                    live demo <ArrowUpRight size={16} />
                                </a>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Projects;
