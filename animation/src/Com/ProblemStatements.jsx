import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import problemsData from "../utils/ps.json";

const ProblemStatements = () => {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [expandedProblem, setExpandedProblem] = useState(null);

    // Debug: Log the imported data
    useEffect(() => {
        console.log("Raw problemsData:", problemsData);
        console.log("Themes:", problemsData?.themes);
        console.log("Number of themes:", problemsData?.themes?.length);
    }, []);

    // Safely access the data with fallbacks - FIX: Use 'themes' not 'categories'
    const categoriesData = problemsData?.themes || [];
    const categories = ["All", ...categoriesData.map(cat => cat.name)];

    const filteredProblems = categoriesData
        .filter(cat => selectedCategory === "All" || cat.name === selectedCategory)
        .flatMap(cat => 
            (cat.problems || [])
                .map(prob => ({ ...prob, category: cat.name }))
        );

    // Debug: Log filtered results
    useEffect(() => {
        console.log("Selected Category:", selectedCategory);
        console.log("Filtered Problems Count:", filteredProblems.length);
        console.log("First few problems:", filteredProblems.slice(0, 3));
    }, [selectedCategory, filteredProblems.length]);

    return (
        <div className="min-h-screen w-full bg-[#0a0a0a] text-white">
            {/* Navigation Bar */}
            <nav className="fixed top-3 left-1/2 -translate-x-1/2 z-[9999]">
                <div className="h-[50px] px-6 backdrop-blur-xl bg-[#00000017] border border-white/30 shadow-[0_4px_20px_rgba(0,0,0,0.4)] rounded-[30vh] flex items-center gap-4">
                    <Link 
                        to="/" 
                        className="font-loadfont text-[14px] font-semibold text-white hover:text-orange-400 transition-colors"
                    >
                        ← Back to Home
                    </Link>
                </div>
            </nav>

            {/* Main Content */}
            <div className="pt-24 px-6 md:px-12 lg:px-24 pb-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="max-w-7xl mx-auto"
                >
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-loadfont mb-4 bg-gradient-to-r from-orange-500 via-yellow-400 to-red-600 bg-clip-text text-transparent">
                        Problem Statements
                    </h1>
                    <p className="text-lg md:text-xl text-gray-400 mb-8">
                        Explore {filteredProblems.length} innovative challenges across {categoriesData.length} categories
                    </p>

                    {/* Filters */}
                    <div className="flex flex-col md:flex-row gap-4 mb-8">
                        {/* Category Filter */}
                        <div className="flex-1">
                            <label className="block text-sm font-semibold text-gray-400 mb-2">Category</label>
                            <select
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-orange-400 transition-colors"
                            >
                                {categories.map(cat => (
                                    <option key={cat} value={cat} className="bg-[#0a0a0a]">{cat}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Problem Cards */}
                    <div className="space-y-4">
                        <AnimatePresence mode="popLayout">
                            {filteredProblems.map((problem, index) => (
                                <motion.div
                                    key={`${problem.category}-${problem.id}`}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-2xl overflow-hidden hover:border-orange-400/30 transition-all"
                                >
                                    <div
                                        onClick={() => setExpandedProblem(expandedProblem === `${problem.category}-${problem.id}` ? null : `${problem.category}-${problem.id}`)}
                                        className="p-6 cursor-pointer"
                                    >
                                        <div className="flex flex-wrap items-start gap-3 mb-3">
                                            <span className="px-3 py-1 rounded-full text-xs font-semibold border border-purple-400/30 bg-purple-400/10 text-purple-400">
                                                {problem.category}
                                            </span>
                                            <span className="px-3 py-1 rounded-full text-xs font-semibold border border-orange-400/30 bg-orange-400/10 text-orange-400">
                                                Problem #{problem.id}
                                            </span>
                                        </div>
                                        
                                        <h3 className="text-xl md:text-2xl font-bold mb-3 text-white">
                                            {problem.title}
                                        </h3>
                                        
                                        <p className="text-gray-400 leading-relaxed">
                                            {problem.description}
                                        </p>

                                        <div className="mt-4 flex items-center text-orange-400 text-sm font-semibold">
                                            <span>{expandedProblem === `${problem.category}-${problem.id}` ? "Show Less" : "Show More"}</span>
                                            <svg 
                                                className={`w-4 h-4 ml-2 transition-transform ${expandedProblem === `${problem.category}-${problem.id}` ? "rotate-180" : ""}`}
                                                fill="none" 
                                                stroke="currentColor" 
                                                viewBox="0 0 24 24"
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </div>
                                    </div>

                                    {/* Expanded Details */}
                                    <AnimatePresence>
                                        {expandedProblem === `${problem.category}-${problem.id}` && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.3 }}
                                                className="border-t border-white/10"
                                            >
                                                <div className="p-6 space-y-4">
                                    {problem.requirements && Array.isArray(problem.requirements) && (
                                        <div>
                                            <h4 className="text-lg font-bold text-orange-400 mb-2">Requirements</h4>
                                            <ul className="space-y-2">
                                                {problem.requirements.map((req, i) => (
                                                    <li key={i} className="flex items-start text-gray-300">
                                                        <span className="text-orange-400 mr-2">•</span>
                                                        <span>{req}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}                                                    {problem.challenges && (
                                                        <div>
                                                            <h4 className="text-lg font-bold text-yellow-400 mb-2">Challenges</h4>
                                                            {typeof problem.challenges === 'string' ? (
                                                                <p className="text-gray-300">{problem.challenges}</p>
                                                            ) : (
                                                                <ul className="space-y-2">
                                                                    {problem.challenges.map((ch, i) => (
                                                                        <li key={i} className="flex items-start text-gray-300">
                                                                            <span className="text-yellow-400 mr-2">•</span>
                                                                            <span>{ch}</span>
                                                                        </li>
                                                                    ))}
                                                                </ul>
                                                            )}
                                                        </div>
                                                    )}

                                                    {problem.stretchFeatures && Array.isArray(problem.stretchFeatures) && (
                                                        <div>
                                                            <h4 className="text-lg font-bold text-green-400 mb-2">Stretch Features</h4>
                                                            <ul className="space-y-2">
                                                                {problem.stretchFeatures.map((feat, i) => (
                                                                    <li key={i} className="flex items-start text-gray-300">
                                                                        <span className="text-green-400 mr-2">•</span>
                                                                        <span>{feat}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    )}

                                                    {problem.extraFeatures && Array.isArray(problem.extraFeatures) && (
                                                        <div>
                                                            <h4 className="text-lg font-bold text-blue-400 mb-2">Extra Features</h4>
                                                            <ul className="space-y-2">
                                                                {problem.extraFeatures.map((feat, i) => (
                                                                    <li key={i} className="flex items-start text-gray-300">
                                                                        <span className="text-blue-400 mr-2">•</span>
                                                                        <span>{feat}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    )}

                                                    {problem.whyHard && Array.isArray(problem.whyHard) && (
                                                        <div>
                                                            <h4 className="text-lg font-bold text-red-400 mb-2">Why This Is Hard</h4>
                                                            <ul className="space-y-2">
                                                                {problem.whyHard.map((why, i) => (
                                                                    <li key={i} className="flex items-start text-gray-300">
                                                                        <span className="text-red-400 mr-2">•</span>
                                                                        <span>{why}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    )}

                                                    {problem.pitfalls && Array.isArray(problem.pitfalls) && (
                                                        <div>
                                                            <h4 className="text-lg font-bold text-red-400 mb-2">Pitfalls to Avoid</h4>
                                                            <ul className="space-y-2">
                                                                {problem.pitfalls.map((pit, i) => (
                                                                    <li key={i} className="flex items-start text-gray-300">
                                                                        <span className="text-red-400 mr-2">•</span>
                                                                        <span>{pit}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    )}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            ))}
                        </AnimatePresence>

                        {filteredProblems.length === 0 && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-center py-12"
                            >
                                <p className="text-gray-400 text-lg">No problem statements found with the selected filters.</p>
                            </motion.div>
                        )}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default ProblemStatements;
