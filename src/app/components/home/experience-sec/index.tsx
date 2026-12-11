import React from 'react';

const ExperienceSec = () => {
    const experiences = [
        {
            year: "Jul 2024 – Present",
            title: "Front-End Developer",
            company: "Bluewebspark Technologies",
            type: "Fulltime | Indore, India",
            description: "Architected modular frontend architectures for enterprise client portals (Scignyte, Safety & Compliance Platform, Sales CRM) utilizing Next.js (App Router), React.js, and TypeScript. Engineered tabular interfaces with AG-Grid Enterprise with DOM virtualization handling 10,000+ records with sub-second rendering, built in-browser PDF report engines slashing export latency by 65%, and implemented 5-role RBAC security with silent JWT refresh cycles."
        },
        {
            year: "Jan 2024 – Jun 2024",
            title: "Front-End Developer Intern",
            company: "QuantaRock Systems Pvt. Ltd.",
            type: "Internship | Indore, India",
            description: "Translated high-fidelity Figma designs into responsive, cross-browser compatible web modules across client projects using React.js and Tailwind CSS. Developed a reusable UI component library standardizing design tokens, reducing sprint turnaround time by 25%, and integrated 15+ RESTful API endpoints with Error Boundaries and skeleton loaders, decreasing crash rates by 30%."
        }
    ];

    return (
        <section>
            <div className="py-16 md:py-32">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between gap-2 border-b border-black pb-7 mb-9 md:mb-16">
                        <h2>Experience</h2>
                        <p className="text-xl text-primary">( 02 )</p>
                    </div>

                    <div className="space-y-10 md:space-y-16">
                        {experiences.map((exp, index) => (
                            <div key={index} className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 md:gap-4 xl:gap-8 items-start relative">
                                <div className="">
                                    <h3 className="font-bold mb-2 text-black text-xl md:text-2xl">{exp.year}</h3>
                                    <h4 className="text-lg md:text-xl font-normal text-secondary">{exp.title}</h4>
                                </div>

                                <div className="relative">
                                    {index < experiences.length - 1 && (
                                        <div className="absolute left-0 top-3 w-px h-52 sm:h-64 bg-softGray"></div>
                                    )}

                                    <div className="no-print absolute left-0 top-0 transform -translate-x-1/2">
                                        <div className={`no-print w-3.5 h-3.5 rounded-full border-1 bg-white flex items-center justify-center ${index === 0 ? 'border-primary' : 'border-black'
                                            }`}>
                                            {index === 0 && (
                                                <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="pl-4 lg:pl-7">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-xl text-black font-semibold">{exp.company}</span>
                                        </div>
                                        <p className="text-base font-normal text-primary">{exp.type}</p>
                                    </div>
                                </div>

                                <div className="pl-8 sm:pl-0">
                                    <p className="leading-relaxed text-base text-secondary">{exp.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ExperienceSec;