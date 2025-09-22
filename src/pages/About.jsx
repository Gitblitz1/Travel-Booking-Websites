import { motion } from 'framer-motion';
import { Users, Target, Award, Globe } from 'lucide-react';

export default function About() {
    return (
        <div className="min-h-screen bg-white">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.h1
                        className="text-4xl md:text-5xl font-serif font-bold mb-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        About Watan Travels
                    </motion.h1>
                    <motion.p
                        className="text-xl text-blue-100 max-w-3xl mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        Your trusted partner in global travel and documentation services since 2010.
                    </motion.p>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {/* Mission & Vision */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center mb-6">
                            <Target className="h-8 w-8 text-blue-600 mr-3" />
                            <h2 className="text-2xl font-serif font-bold text-gray-900">Our Mission</h2>
                        </div>
                        <p className="text-gray-600 text-lg leading-relaxed">
                            To provide exceptional travel and documentation services that empower individuals and businesses
                            to navigate global opportunities with confidence, security, and ease.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center mb-6">
                            <Globe className="h-8 w-8 text-blue-600 mr-3" />
                            <h2 className="text-2xl font-serif font-bold text-gray-900">Our Vision</h2>
                        </div>
                        <p className="text-gray-600 text-lg leading-relaxed">
                            To be the world's most trusted travel services partner, breaking down barriers and creating
                            seamless global connections for people across all continents.
                        </p>
                    </motion.div>
                </div>

                {/* Story */}
                <motion.div
                    className="mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl font-serif font-bold text-gray-900 mb-8 text-center">Our Story</h2>
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 md:p-12">
                        <p className="text-gray-700 text-lg leading-relaxed mb-6">
                            Founded in 2010, Watan Travels began as a small agency with a big dream: to make international
                            travel and documentation accessible to everyone. What started as a passion project has grown into
                            a comprehensive service provider trusted by thousands of clients worldwide.
                        </p>
                        <p className="text-gray-700 text-lg leading-relaxed">
                            Over the years, we've expanded our services to include visa processing, passport assistance,
                            PAN card services, secure money transfers, and much more. Our team of experts brings decades
                            of combined experience in immigration laws, international regulations, and customer service
                            excellence.
                        </p>
                    </div>
                </motion.div>

                {/* Values */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl font-serif font-bold text-gray-900 mb-12 text-center">Our Values</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: <Users className="h-12 w-12 text-blue-600" />,
                                title: "Customer First",
                                description: "Our clients' success is our success. We prioritize your needs and work tirelessly to exceed your expectations."
                            },
                            {
                                icon: <Award className="h-12 w-12 text-blue-600" />,
                                title: "Excellence",
                                description: "We strive for perfection in every service we provide, ensuring quality and accuracy in all our work."
                            },
                            {
                                icon: <Globe className="h-12 w-12 text-blue-600" />,
                                title: "Global Mindset",
                                description: "We think beyond borders, understanding diverse cultures and regulations to serve you better."
                            }
                        ].map((value, index) => (
                            <div key={index} className="text-center p-6 card">
                                <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 mb-6">
                                    {value.icon}
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                                <p className="text-gray-600">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Stats */}
                <motion.div
                    className="mt-16 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white text-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                >
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        <div>
                            <div className="text-3xl md:text-4xl font-bold mb-2">10K+</div>
                            <div className="text-blue-100">Happy Clients</div>
                        </div>
                        <div>
                            <div className="text-3xl md:text-4xl font-bold mb-2">50+</div>
                            <div className="text-blue-100">Countries Served</div>
                        </div>
                        <div>
                            <div className="text-3xl md:text-4xl font-bold mb-2">13+</div>
                            <div className="text-blue-100">Years Experience</div>
                        </div>
                        <div>
                            <div className="text-3xl md:text-4xl font-bold mb-2">99%</div>
                            <div className="text-blue-100">Success Rate</div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}