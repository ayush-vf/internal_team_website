import { motion } from "framer-motion";
import { Target, Lightbulb, Globe } from "lucide-react";

const About = () => {
    const animations = {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6 }
    };

    return (
        <div className="container-custom pb-20 pt-10">
            {/* Header Section */}
            <motion.div
                className="text-center mb-16"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
            >
                <span className="text-[var(--primary-green)] font-bold tracking-wider uppercase text-sm">Who We Are</span>
                <h1 className="text-4xl md:text-6xl font-bold mt-2 text-gray-900">
                    Driving the <span className="text-[var(--primary-green)]">Green Transition</span>
                </h1>
                <p className="mt-6 text-xl text-gray-600 max-w-2xl mx-auto">
                    We are a dedicated team of researchers, modelers, and policy experts committed to finding sustainable pathways for a low-carbon future.
                </p>
            </motion.div>

            {/* Mission & Vision Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                {[
                    { icon: Target, title: "Our Mission", text: "To provide data-driven insights and robust models that inform effective climate policy and energy strategies." },
                    { icon: Lightbulb, title: "Our Vision", text: "A world where economic growth and environmental sustainability go hand in hand, powered by clean energy." },
                    { icon: Globe, title: "Global Impact", text: "Collaborating across borders to address the universal challenge of climate change through localized solutions." }
                ].map((item, index) => (
                    <motion.div
                        key={index}
                        className="glass p-8 rounded-2xl border border-white/50 hover:shadow-xl transition-all"
                        initial={animations.initial}
                        animate={animations.animate}
                        transition={{ ...animations.transition, delay: index * 0.2 }}
                        whileHover={{ y: -10 }}
                    >
                        <div className="w-14 h-14 bg-green-100 rounded-lg flex items-center justify-center text-[var(--primary-green)] mb-6">
                            <item.icon size={32} />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-4">{item.title}</h3>
                        <p className="text-gray-600 leading-relaxed">{item.text}</p>
                    </motion.div>
                ))}
            </div>

            {/* Stats/Image Section */}
            <motion.div
                className="rounded-3xl overflow-hidden relative h-[400px] shadow-2xl"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
            >
                <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/40 z-10"></div>
                <img
                    src="https://images.unsplash.com/photo-1497435334941-8c899ee7e8e9?q=80&w=2074&auto=format&fit=crop"
                    alt="Team collaboration"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 z-20 flex flex-col justify-center items-center text-center p-8">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to make an impact?</h2>
                    <p className="text-gray-200 text-lg max-w-xl mb-8">
                        Our models have successfully guided policy decisions in over 5 regions, reducing projected carbon emissions by significant margins.
                    </p>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-[var(--primary-green)] text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-[var(--primary-green)]/50 transition-all border border-transparent"
                    >
                        Join Our Team
                    </motion.button>
                </div>
            </motion.div>
        </div>
    );
};

export default About;
