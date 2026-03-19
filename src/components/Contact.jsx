import { motion } from 'framer-motion';
import { Mail, Twitter, Linkedin, Github } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="container contact-section">
            <motion.h2
                className="section-title"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease: [0.25, 0.8, 0.25, 1] }}
            >
                let's talk.
            </motion.h2>

            <motion.p
                className="contact-text"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.8, 0.25, 1] }}
            >
                interested in collaborating or just want to say hi?
                my inbox is always open. i'll try my best to get back to you!
            </motion.p>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, delay: 0.4, ease: [0.25, 0.8, 0.25, 1] }}
            >
                <a href="mailto:hello@cyberportfolio.dev" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.05rem' }}>
                    <Mail size={18} style={{ marginRight: '10px' }} />
                    say hello
                </a>
            </motion.div>

            <div className="social-links">
                <motion.a
                    href="#"
                    className="social-icon"
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, delay: 0.5, ease: [0.25, 0.8, 0.25, 1] }}
                >
                    <Github size={20} />
                </motion.a>
                <motion.a
                    href="#"
                    className="social-icon"
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, delay: 0.6, ease: [0.25, 0.8, 0.25, 1] }}
                >
                    <Linkedin size={20} />
                </motion.a>
                <motion.a
                    href="#"
                    className="social-icon"
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, delay: 0.7, ease: [0.25, 0.8, 0.25, 1] }}
                >
                    <Twitter size={20} />
                </motion.a>
            </div>
        </section>
    );
};

export default Contact;
