import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
    return (
        <section id="about" className="hero container">
            <div className="hero-content">
                <motion.span
                    className="hero-greeting"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.1, ease: [0.25, 0.8, 0.25, 1] }}
                >
                    hi there, I am
                </motion.span>

                <motion.h1
                    className="hero-title"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.8, 0.25, 1] }}
                >
                    a <span className="gradient-text">creative</span><br />
                    developer
                </motion.h1>

                <motion.p
                    className="hero-subtitle"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.8, 0.25, 1] }}
                >
                    I design & build clean, minimalist, and beautifully smooth web experiences,
                    focusing on simplicity and carefully crafted details.
                </motion.p>

                <motion.div
                    className="cta-group"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.4, ease: [0.25, 0.8, 0.25, 1] }}
                >
                    <a href="#projects" className="btn btn-primary">
                        view work <ArrowRight size={18} />
                    </a>
                    <a href="#contact" className="btn btn-outline">
                        contact me
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
