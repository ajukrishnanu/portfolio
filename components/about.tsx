"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
            },
        },
    };

    return (
        <section
            id="about"
            className="py-20 md:py-32 bg-gradient-to-b from-background to-secondary/20"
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
                        <span className="gradient-text">About Me</span>
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Get to know more about my background and passion for web development
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto"
                >
                    <motion.div variants={itemVariants}>
                        <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-2 hover:border-primary/50">
                            <CardContent className="p-8">
                                <h3 className="text-2xl font-bold mb-4 text-primary">
                                    My Journey
                                </h3>
                                <p className="text-muted-foreground leading-relaxed mb-4">
                                    I'm a passionate React developer with a strong foundation in
                                    modern web technologies. My journey in web development started
                                    with a curiosity about how websites work, and it has evolved
                                    into a deep passion for creating beautiful, functional, and
                                    user-friendly applications.
                                </p>
                                <p className="text-muted-foreground leading-relaxed">
                                    I specialize in building responsive, performant web
                                    applications using React, Next.js, Tailwind CSS, and shadcn/ui.
                                    I'm constantly learning and exploring new technologies to stay
                                    at the forefront of web development.
                                </p>
                            </CardContent>
                        </Card>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-2 hover:border-primary/50">
                            <CardContent className="p-8">
                                <h3 className="text-2xl font-bold mb-4 text-primary">
                                    What I Do
                                </h3>
                                <ul className="space-y-3 text-muted-foreground">
                                    {[
                                        "Build modern, responsive web applications",
                                        "Create reusable component libraries",
                                        "Implement smooth animations and transitions",
                                        "Optimize performance and user experience",
                                        "Write clean, maintainable code",
                                        "Collaborate with teams to deliver quality products",
                                    ].map((item, index) => (
                                        <motion.li
                                            key={index}
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.1 }}
                                            className="flex items-start gap-3"
                                        >
                                            <span className="text-primary mt-1">▹</span>
                                            <span>{item}</span>
                                        </motion.li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}


