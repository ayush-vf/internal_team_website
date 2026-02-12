import { motion } from "framer-motion";
import { Linkedin, Mail } from "lucide-react";

// Placeholder images from Unsplash
const teamMembers = [
    {
        name: "Dr. Aditi Sharma",
        role: "Lead Modeler",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1888&auto=format&fit=crop",
        bio: "Expert in energy systems optimization with 10+ years of experience."
    },
    {
        name: "Rahul Verma",
        role: "Policy Analyst",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop",
        bio: "Specializes in climate policy frameworks and economic impact assessment."
    },
    {
        name: "Sneha Gupta",
        role: "Data Scientist",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop",
        bio: "Passionate about visualizing complex datasets to drive decision making."
    },
    {
        name: "Vikram Singh",
        role: "Research Associate",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1887&auto=format&fit=crop",
        bio: "Focuses on renewable energy integration and grid stability studies."
    },
    {
        name: "Priya Patel",
        role: "Sustainability Consultant",
        image: "https://images.unsplash.com/photo-1598550874175-4d7112ee7f38?q=80&w=2070&auto=format&fit=crop",
        bio: "Consulting on corporate sustainability strategies and ESG reporting."
    },
    {
        name: "Arjun Reddy",
        role: "GIS Specialist",
        image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1887&auto=format&fit=crop",
        bio: "Mapping renewable resources and land-use patterns for project siting."
    }
];

const Team = () => {
    return (
        <div className="container-custom pb-20 pt-10">
            <motion.div
                className="text-center mb-16"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <span className="text-[var(--primary-green)] font-bold tracking-wider uppercase text-sm">Meet the Team</span>
                <h1 className="text-4xl md:text-5xl font-bold mt-2 text-gray-900">The Minds Behind the Models</h1>
                <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
                    A diverse group of experts working together to solve the climate crisis.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {teamMembers.map((member, index) => (
                    <motion.div
                        key={index}
                        className="group relative"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        whileHover={{ y: -10 }}
                    >
                        <div className="relative overflow-hidden rounded-2xl shadow-lg aspect-[3/4]">
                            <img
                                src={member.image}
                                alt={member.name}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                            />
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 pt-20 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                <h3 className="text-white text-xl font-bold">{member.name}</h3>
                                <p className="text-[var(--primary-green)] font-medium mb-2">{member.role}</p>
                                <p className="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                                    {member.bio}
                                </p>
                                <div className="flex gap-3 mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
                                    <a href="#" className="text-white hover:text-[var(--primary-green)] transition-colors"><Linkedin size={20} /></a>
                                    <a href="#" className="text-white hover:text-[var(--primary-green)] transition-colors"><Mail size={20} /></a>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Team;
