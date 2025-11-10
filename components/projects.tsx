"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Github, ExternalLink, ArrowRight } from "lucide-react";

const projects = [
    {
        title: "E-Commerce Platform",
        description:
            "A modern e-commerce platform built with Next.js, featuring product catalog, shopping cart, and payment integration. Demonstrates advanced React patterns and state management.",
        technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
        image: "🛒",
        github: "https://github.com",
        demo: "https://example.com",
        featured: true,
    },
    {
        title: "Task Management App",
        description:
            "A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features. Built with React and modern UI components.",
        technologies: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
        image: "📋",
        github: "https://github.com",
        demo: "https://example.com",
        featured: true,
    },
    {
        title: "Portfolio Website",
        description:
            "A stunning portfolio website showcasing projects and skills with smooth animations and modern design. Built using Next.js, Tailwind CSS, and shadcn/ui components.",
        technologies: ["Next.js", "React", "Tailwind CSS", "shadcn/ui", "Framer Motion"],
        image: "🎨",
        github: "https://github.com",
        demo: "https://example.com",
        featured: false,
    },
    {
        title: "Dashboard Analytics",
        description:
            "A comprehensive analytics dashboard with interactive charts, data visualization, and real-time updates. Features responsive design and dark mode support.",
        technologies: ["React", "TypeScript", "Chart.js", "Tailwind CSS"],
        image: "📊",
        github: "https://github.com",
        demo: "https://example.com",
        featured: false,
    },
];

export default function Projects() {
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
        <section id="projects" className="py-20 md:py-32">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        <span className="gradient-text">Featured Projects</span>
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        A showcase of my recent work and projects built with React, Tailwind CSS, and shadcn/ui
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto"
                >
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            variants={cardVariants}
                            whileHover={{ scale: 1.02, y: -5 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <Card className="h-full flex flex-col hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50 group">
                                <CardHeader>
                                    <div className="flex items-start justify-between gap-4 mb-4">
                                        <div className="text-6xl">{project.image}</div>
                                        {project.featured && (
                                            <Badge variant="default" className="shrink-0">
                                                Featured
                                            </Badge>
                                        )}
                                    </div>
                                    <CardTitle className="text-2xl font-bold mb-2">
                                        {project.title}
                                    </CardTitle>
                                    <CardDescription className="text-base leading-relaxed">
                                        {project.description}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="flex-grow">
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.technologies.map((tech) => (
                                            <Badge
                                                key={tech}
                                                variant="secondary"
                                                className="text-xs hover:bg-primary hover:text-primary-foreground transition-colors"
                                            >
                                                {tech}
                                            </Badge>
                                        ))}
                                    </div>
                                </CardContent>
                                <CardFooter className="flex gap-4">
                                    <Button
                                        variant="outline"
                                        className="flex-1 group/btn"
                                        onClick={() => window.open(project.github, "_blank")}
                                    >
                                        <Github className="mr-2 h-4 w-4 group-hover/btn:rotate-12 transition-transform" />
                                        Code
                                    </Button>
                                    <Button
                                        className="flex-1 group/btn"
                                        onClick={() => window.open(project.demo, "_blank")}
                                    >
                                        <ExternalLink className="mr-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                                        Live Demo
                                    </Button>
                                </CardFooter>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    className="text-center mt-12"
                >
                    <Button
                        variant="outline"
                        size="lg"
                        className="group"
                        onClick={() => window.open("https://github.com", "_blank")}
                    >
                        View All Projects
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}


