import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, Tag } from "lucide-react";

const projects = [
    {
        title: "National Energy Strategy 2050",
        category: "Policy",
        status: "Ongoing",
        description: "Developing a comprehensive roadmap for national energy transition, focusing on renewables and grid modernization.",
        date: "2024 - Present"
    },
    {
        title: "Urban Decarbonization Model",
        category: "Modeling",
        status: "Completed",
        description: "A spatial model to analyze carbon footprints of major cities and propose zonal reduction strategies.",
        date: "2022 - 2023"
    },
    {
        title: "Green Hydrogen Feasibility Study",
        category: "Research",
        status: "New",
        description: "Assessing the economic and technical viability of green hydrogen production in coastal regions.",
        date: "2024"
    },
    {
        title: "Carbon Pricing Impact Analysis",
        category: "Economics",
        status: "Ongoing",
        description: "Simulating the effects of various carbon pricing mechanisms on industrial competitiveness and household income.",
        date: "2023 - Present"
    },
    {
        title: "Renewable Energy Zone Mapping",
        category: "GIS",
        status: "Completed",
        description: "Mapping optimal zones for solar and wind farms based on resource potential and land constraints.",
        date: "2022"
    },
    {
        title: "EV Adoption Scenarios",
        category: "Transport",
        status: "Ongoing",
        description: "Modeling EV uptake rates under different policy incentives and charging infrastructure rollout plans.",
        date: "2023 - 2025"
    }
];

const Projects = () => {
    return (
        <div className="container-custom pb-20 pt-10">
            <motion.div
                className="text-center mb-16"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <span className="text-[var(--primary-green)] font-bold tracking-wider uppercase text-sm">Our Portfolio</span>
                <h1 className="text-4xl md:text-5xl font-bold mt-2 text-gray-900">Featured Projects</h1>
                <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
                    Explore our latest work in energy modeling, policy analysis, and sustainable development.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                    <motion.div
                        key={index}
                        className="group glass p-6 rounded-2xl border border-white/50 hover:border-[var(--primary-green)]/30 transition-all duration-300 flex flex-col h-full relative overflow-hidden"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                    >
                        {/* Decorative Background Blob */}
                        <div className="absolute -right-10 -top-10 w-32 h-32 bg-[var(--primary-green)]/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>

                        <div className="flex justify-between items-start mb-4 relative z-10">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold 
                ${project.status === 'Ongoing' ? 'bg-blue-100 text-blue-600' :
                                    project.status === 'Completed' ? 'bg-green-100 text-green-600' :
                                        'bg-purple-100 text-purple-600'}`}>
                                {project.status}
                            </span>
                            <motion.button
                                whileHover={{ rotate: 45 }}
                                className="text-gray-400 hover:text-[var(--primary-green)] transition-colors"
                            >
                                <ArrowUpRight size={20} />
                            </motion.button>
                        </div>

                        <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-[var(--primary-green)] transition-colors relative z-10">
                            {project.title}
                        </h3>

                        <p className="text-gray-600 text-sm mb-6 flex-grow relative z-10 leading-relaxed">
                            {project.description}
                        </p>

                        <div className="flex items-center gap-4 text-xs text-gray-500 mt-auto pt-4 border-t border-gray-100 relative z-10">
                            <div className="flex items-center gap-1">
                                <Tag size={14} />
                                {project.category}
                            </div>
                            <div className="flex items-center gap-1">
                                <Calendar size={14} />
                                {project.date}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Projects;
