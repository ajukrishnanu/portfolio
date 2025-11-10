"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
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
        hidden: { opacity: 0, y: 20 },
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
            id="home"
            className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
        >
            {/* Animated Background */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 animate-gradient" />
                <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-pulse-slow" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="text-center space-y-8"
                >
                    <motion.div variants={itemVariants}>
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                            className="w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-1"
                        >
                            <div className="w-full h-full rounded-full bg-background flex items-center justify-center text-4xl font-bold gradient-text text-white">
                                AJ
                            </div>
                        </motion.div>
                    </motion.div>

                    <motion.h1
                        variants={itemVariants}
                        className="text-5xl md:text-7xl font-bold"
                    >
                        <span className="gradient-text">Hi, I'm Ajukrishnan</span>
                    </motion.h1>

                    <motion.p
                        variants={itemVariants}
                        className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto"
                    >
                        A passionate{" "}
                        <span className="text-primary font-semibold">React Developer</span>{" "}
                        specializing in modern web technologies
                    </motion.p>

                    <motion.p
                        variants={itemVariants}
                        className="text-lg text-muted-foreground max-w-xl mx-auto"
                    >
                        Crafting beautiful, responsive, and performant web experiences with
                        React, Tailwind CSS, and shadcn/ui
                    </motion.p>

                    <motion.div
                        variants={itemVariants}
                        className="flex flex-wrap justify-center gap-4 pt-4"
                    >
                        <Button
                            size="lg"
                            className="group relative overflow-hidden"
                            onClick={() => {
                                const link = document.createElement("a");
                                link.href = "/Ajukrishnan_u.pdf";
                                link.download = "Ajukrishnan_Resume.pdf";
                                link.click();
                            }}
                        >
                            <Download className="mr-2 h-4 w-4 group-hover:animate-bounce" />
                            Download Resume
                        </Button>
                        <Button
                            variant="outline"
                            size="lg"
                            onClick={() => {
                                const element = document.querySelector("#contact");
                                element?.scrollIntoView({ behavior: "smooth" });
                            }}
                        >
                            Get In Touch
                        </Button>
                    </motion.div>

                    <motion.div
                        variants={itemVariants}
                        className="flex justify-center space-x-6 pt-8"
                    >
                        {[
                            { icon: Github, href: "https://github.com", label: "GitHub" },
                            {
                                icon: Linkedin,
                                href: "https://linkedin.com",
                                label: "LinkedIn",
                            },
                            { icon: Mail, href: "mailto:your.email@example.com", label: "Email" },
                        ].map(({ icon: Icon, href, label }) => (
                            <motion.a
                                key={label}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.2, rotate: 5 }}
                                whileTap={{ scale: 0.9 }}
                                className="p-3 rounded-full bg-card border hover:bg-accent transition-colors"
                                aria-label={label}
                            >
                                <Icon className="h-5 w-5" />
                            </motion.a>
                        ))}
                    </motion.div>

                    <motion.div
                        variants={itemVariants}
                        className="pt-16"
                    >
                        <motion.button
                            onClick={() => {
                                const element = document.querySelector("#about");
                                element?.scrollIntoView({ behavior: "smooth" });
                            }}
                            animate={{ y: [0, 10, 0] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            className="p-3 rounded-full bg-card border hover:bg-accent transition-colors"
                        >
                            <ArrowDown className="h-6 w-6" />
                        </motion.button>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}


