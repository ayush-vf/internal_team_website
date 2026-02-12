import { motion } from "framer-motion";
import { ArrowRight, Leaf, BarChart3, Users } from "lucide-react";

const Home = () => {
    return (
        <div className="container-custom pb-20">
            {/* Hero Section */}
            <section className="flex flex-col md:flex-row items-center justify-between py-20 gap-10">
                <motion.div
                    className="md:w-1/2"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="inline-block px-4 py-1.5 rounded-full bg-[rgba(154,201,61,0.1)] text-[var(--primary-green)] font-semibold text-sm mb-6">
                        Leading the Change
                    </span>
                    <h1 className="text-5xl md:text-7xl font-bold leading-tight text-gray-900 mb-6">
                        Pioneering <span className="text-[var(--primary-green)]">Low Carbon</span> <br />
                        Future Pathways
                    </h1>
                    <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-lg">
                        We model sustainable futures and design actionable pathways to a low-carbon economy. Join us in shaping a greener world.
                    </p>
                    <div className="flex gap-4">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-[var(--primary-green)] text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
                        >
                            Explore Projects <ArrowRight size={20} />
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-3 rounded-full font-semibold border-2 border-gray-200 text-gray-700 hover:border-[var(--primary-green)] hover:text-[var(--primary-green)] transition-all"
                        >
                            Learn More
                        </motion.button>
                    </div>
                </motion.div>

                <motion.div
                    className="md:w-1/2 relative"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    {/* Abstract Graphic Representation */}
                    <div className="relative w-full aspect-square max-w-md mx-auto">
                        <div className="absolute inset-0 bg-gradient-to-tr from-[var(--primary-green)] to-emerald-300 rounded-full opacity-20 blur-3xl animate-pulse"></div>
                        <div className="relative z-10 glass rounded-2xl p-8 shadow-2xl border border-white/50">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-green-100 rounded-lg text-[var(--primary-green)]">
                                    <BarChart3 size={32} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-800">Carbon Reduction</h3>
                                    <p className="text-sm text-gray-500">-45% vs Baseline</p>
                                </div>
                            </div>
                            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full bg-[var(--primary-green)]"
                                    initial={{ width: 0 }}
                                    animate={{ width: "75%" }}
                                    transition={{ duration: 1.5, delay: 0.5 }}
                                />
                            </div>
                            <div className="mt-8 flex items-center gap-4">
                                <div className="p-3 bg-blue-100 rounded-lg text-blue-600">
                                    <Leaf size={32} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-800">Renewable Energy</h3>
                                    <p className="text-sm text-gray-500">80% Integration</p>
                                </div>
                            </div>
                            <div className="h-2 bg-gray-100 rounded-full overflow-hidden mt-2">
                                <motion.div
                                    className="h-full bg-blue-500"
                                    initial={{ width: 0 }}
                                    animate={{ width: "90%" }}
                                    transition={{ duration: 1.5, delay: 0.7 }}
                                />
                            </div>
                        </div>

                        {/* Floating elements */}
                        <motion.div
                            animate={{ y: [0, -20, 0] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                            className="absolute -top-10 -right-10 glass p-4 rounded-xl shadow-lg border border-white/60"
                        >
                            <div className="flex items-center gap-2">
                                <Users size={20} className="text-purple-500" />
                                <span className="font-semibold text-gray-700">Team Insights</span>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </section>

            {/* Features/Stats Section */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
                {[
                    { title: "Projections", value: "2050", desc: "Long-term scenario modelling" },
                    { title: "Team Members", value: "15+", desc: "Experts in energy & climate" },
                    { title: "Active Projects", value: "8", desc: "Driving policy change" }
                ].map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.8 + (index * 0.1) }}
                        className="glass p-8 rounded-2xl hover:shadow-xl transition-all border border-white/50"
                    >
                        <h3 className="text-4xl font-bold text-[var(--primary-green)] mb-2">{item.value}</h3>
                        <h4 className="text-xl font-semibold text-gray-800 mb-1">{item.title}</h4>
                        <p className="text-gray-500">{item.desc}</p>
                    </motion.div>
                ))}
            </section>
        </div>
    );
};

export default Home;
