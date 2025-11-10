"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const skillCategories = [
    {
        title: "Frontend",
        skills: [
            "React",
            "Next.js",
            "TypeScript",
            "JavaScript",
            "HTML5",
            "CSS3",
            "Tailwind CSS",
            "shadcn/ui",
        ],
        color: "from-blue-500 to-cyan-500",
    },
    {
        title: "Styling & UI",
        skills: [
            "Tailwind CSS",
            "CSS Modules",
            "Sass/SCSS",
            "Framer Motion",
            "Radix UI",
            "Responsive Design",
        ],
        color: "from-purple-500 to-pink-500",
    },
    {
        title: "Tools & Others",
        skills: [
            "Git",
            "VS Code",
            "npm/yarn",
            "Webpack",
            "Vite",
            "Figma",
            "Jest",
            "Testing Library",
        ],
        color: "from-green-500 to-emerald-500",
    },
];

export default function Skills() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 30, scale: 0.9 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.5,
            },
        },
    };

    return (
        <section id="skills" className="py-20 md:py-32">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        <span className="gradient-text">Skills & Technologies</span>
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Technologies and tools I work with to bring ideas to life
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto"
                >
                    {skillCategories.map((category, categoryIndex) => (
                        <motion.div
                            key={category.title}
                            variants={cardVariants}
                            whileHover={{ scale: 1.05, y: -10 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <Card className="h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50">
                                <CardHeader>
                                    <CardTitle className="text-xl font-bold flex items-center gap-2">
                                        <div
                                            className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.color}`}
                                        />
                                        {category.title}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex flex-wrap gap-2">
                                        {category.skills.map((skill, skillIndex) => (
                                            <motion.div
                                                key={skill}
                                                initial={{ opacity: 0, scale: 0 }}
                                                whileInView={{ opacity: 1, scale: 1 }}
                                                viewport={{ once: true }}
                                                transition={{
                                                    delay: categoryIndex * 0.1 + skillIndex * 0.05,
                                                    type: "spring",
                                                    stiffness: 200,
                                                }}
                                                whileHover={{ scale: 1.1, rotate: 2 }}
                                            >
                                                <Badge
                                                    variant="secondary"
                                                    className="text-sm px-3 py-1 cursor-default hover:bg-primary hover:text-primary-foreground transition-colors"
                                                >
                                                    {skill}
                                                </Badge>
                                            </motion.div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Highlighted Skills */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    className="mt-16 max-w-4xl mx-auto"
                >
                    <Card className="bg-gradient-to-r from-primary/10 via-purple-500/10 to-pink-500/10 border-primary/20">
                        <CardContent className="p-8">
                            <h3 className="text-2xl font-bold mb-6 text-center">
                                Core Expertise
                            </h3>
                            <div className="flex flex-wrap justify-center gap-4">
                                {["React", "Tailwind CSS", "shadcn/ui", "TypeScript", "Next.js"].map(
                                    (skill) => (
                                        <motion.div
                                            key={skill}
                                            whileHover={{ scale: 1.15, rotate: 5 }}
                                            whileTap={{ scale: 0.95 }}
                                        >
                                            <Badge
                                                variant="default"
                                                className="text-base px-4 py-2 font-semibold"
                                            >
                                                {skill}
                                            </Badge>
                                        </motion.div>
                                    )
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </section>
    );
}


