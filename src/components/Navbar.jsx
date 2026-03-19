import { motion } from 'framer-motion';

const Navbar = () => {
    return (
        <motion.nav
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.25, 0.8, 0.25, 1] }}
        >
            <div className="logo">portfolio.</div>
            <div className="nav-links">
                <a href="#about">about.</a>
                <a href="#projects">work.</a>
                <a href="#skills">skills.</a>
                <a href="#contact">contact.</a>
            </div>
        </motion.nav>
    );
};

export default Navbar;
