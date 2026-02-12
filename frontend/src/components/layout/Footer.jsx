import { Link } from "react-router-dom";
import logo from "../../assets/images/Vasudha_Logo.png";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const links = [
        { name: "Home", path: "/" },
        { name: "About Us", path: "/about" },
        { name: "Projects", path: "/projects" },
        { name: "Other Team", path: "/team" },
    ];

    return (
        <footer className="relative mt-auto border-t border-gray-100 bg-white/80 backdrop-blur-md">
            <div className="container-custom py-12 flex flex-col md:flex-row justify-between items-center gap-8">
                {/* Brand Section */}
                <div className="flex flex-col items-center md:items-start text-center md:text-left">
                    <div className="flex items-center gap-3 mb-2">
                        <img src={logo} alt="Vasudha Logo" className="h-10 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-500" />
                        <div className="flex flex-col items-start">
                            <h3 className="text-lg font-bold text-gray-900 leading-none">
                                Low Carbon Pathways
                            </h3>
                            <span className="text-xs text-primary font-semibold tracking-wider uppercase mt-0.5">
                                & Modelling
                            </span>
                        </div>
                    </div>
                </div>

                {/* Quick Links */}
                <nav>
                    <ul className="flex flex-wrap justify-center md:justify-end gap-6 md:gap-10">
                        {links.map((link) => (
                            <li key={link.name}>
                                <Link
                                    to={link.path}
                                    className="text-gray-600 hover:text-primary font-medium text-sm transition-colors relative group py-2"
                                >
                                    {link.name}
                                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary bg-opacity-80 rounded-full transition-all duration-300 group-hover:w-full"></span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>

            {/* Copyright */}
            <div className="border-t border-gray-100 bg-gray-50/50">
                <div className="container-custom py-6 text-center">
                    <p className="text-gray-400 text-xs font-medium tracking-wide">
                        &copy; {currentYear} Low Carbon Pathways & Modelling. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
