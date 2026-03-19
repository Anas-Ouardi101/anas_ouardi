import { motion } from 'framer-motion';

const skills = [
    "react", "three.js", "framer motion", "javascript",
    "typescript", "node.js", "css / scss", "next.js",
    "html5", "vite", "ui / ux design"
];

const Skills = () => {
    return (
        <section id="skills" className="container">
            <motion.h2
                className="section-title"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease: [0.25, 0.8, 0.25, 1] }}
            >
                tools i use.
            </motion.h2>

            <div className="skills-container">
                {skills.map((skill, index) => (
                    <motion.div
                        key={skill}
                        className="skill-item"
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.6, delay: index * 0.05, ease: [0.25, 0.8, 0.25, 1] }}
                    >
                        <span>{skill}</span>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Skills;
