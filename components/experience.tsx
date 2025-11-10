"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Briefcase } from "lucide-react";

const experiences = [
    {
        title: "Frontend Developer",
        company: "Your Company",
        location: "Remote / On-site",
        period: "2024 - Present",
        description: [
            "Developed and maintained responsive web applications using React and Next.js",
            "Implemented modern UI components using Tailwind CSS and shadcn/ui",
            "Collaborated with cross-functional teams to deliver high-quality products",
            "Optimized application performance and user experience",
        ],
        technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    },
    {
        title: "React Developer",
        company: "Previous Company",
        location: "Remote / On-site",
        period: "2022 - 2024",
        description: [
            "Built reusable component libraries and design systems",
            "Implemented complex state management solutions",
            "Created interactive user interfaces with smooth animations",
            "Mentored junior developers and conducted code reviews",
        ],
        technologies: ["React", "JavaScript", "CSS3", "Redux", "Framer Motion"],
    },
];

export default function Experience() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -50 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.5,
            },
        },
    };

    return (
        <section
            id="experience"
            className="py-20 md:py-32 bg-gradient-to-b from-secondary/20 to-background"
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        <span className="gradient-text">Experience</span>
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        My professional journey and the projects I've worked on
                    </p>
                </motion.div>

                <div className="max-w-4xl mx-auto">
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="relative"
                    >
                        {/* Timeline line */}
                        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-purple-500 to-pink-500 transform md:-translate-x-1/2" />

                        {experiences.map((exp, index) => (
                            <motion.div
                                key={index}
                                variants={itemVariants}
                                className={`relative mb-12 pl-20 md:pl-0 ${index % 2 === 0 ? "md:pr-[calc(50%+2rem)]" : "md:pl-[calc(50%+2rem)]"
                                    }`}
                            >
                                <div className="flex items-start gap-6">
                                    {/* Timeline dot */}
                                    <div className="relative z-10 flex-shrink-0">
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            whileInView={{ scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.2, type: "spring" }}
                                            className="w-16 h-16 rounded-full bg-gradient-to-br from-primary via-purple-500 to-pink-500 p-1"
                                        >
                                            <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
                                                <Briefcase className="h-6 w-6 text-primary" />
                                            </div>
                                        </motion.div>
                                    </div>

                                    <Card className="flex-1 hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50">
                                        <CardHeader>
                                            <div className="flex flex-wrap items-start justify-between gap-4 mb-2">
                                                <CardTitle className="text-2xl font-bold">
                                                    {exp.title}
                                                </CardTitle>
                                                <Badge variant="secondary" className="text-sm">
                                                    {exp.period}
                                                </Badge>
                                            </div>
                                            <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                                                <div className="flex items-center gap-2">
                                                    <Briefcase className="h-4 w-4" />
                                                    <span className="font-semibold text-foreground">
                                                        {exp.company}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <MapPin className="h-4 w-4" />
                                                    <span>{exp.location}</span>
                                                </div>
                                            </div>
                                        </CardHeader>
                                        <CardContent>
                                            <ul className="space-y-2 mb-4">
                                                {exp.description.map((item, itemIndex) => (
                                                    <motion.li
                                                        key={itemIndex}
                                                        initial={{ opacity: 0, x: -20 }}
                                                        whileInView={{ opacity: 1, x: 0 }}
                                                        viewport={{ once: true }}
                                                        transition={{ delay: itemIndex * 0.1 }}
                                                        className="flex items-start gap-3 text-muted-foreground"
                                                    >
                                                        <span className="text-primary mt-1">▹</span>
                                                        <span>{item}</span>
                                                    </motion.li>
                                                ))}
                                            </ul>
                                            <div className="flex flex-wrap gap-2">
                                                {exp.technologies.map((tech) => (
                                                    <Badge
                                                        key={tech}
                                                        variant="outline"
                                                        className="text-xs hover:bg-primary hover:text-primary-foreground transition-colors"
                                                    >
                                                        {tech}
                                                    </Badge>
                                                ))}
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

