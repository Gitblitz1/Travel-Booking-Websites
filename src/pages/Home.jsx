import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Globe, Shield, Clock, Star } from 'lucide-react';

export default function Home() {
    return (
        <div>
            {/* Hero Section */}
            <section className="relative bg-gradient-to-r from-blue-900 to-indigo-900 text-white overflow-hidden">
                <div className="absolute inset-0 bg-black opacity-20"></div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
                    <div className="text-center">
                        <motion.h1
                            className="text-4xl md:text-6xl font-serif font-bold mb-6"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            Your Journey Begins With{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">
                                Watan Travels
                            </span>
                        </motion.h1>
                        <motion.p
                            className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-blue-100"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            Premium travel services for visa processing, passport assistance, and secure money transfers worldwide.
                        </motion.p>
                        <motion.div
                            className="flex flex-col sm:flex-row gap-4 justify-center"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                        >
                            <Link to="/services" className="btn-primary inline-flex items-center justify-center">
                                Explore Services <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                            <Link to="/contact" className="btn-secondary inline-flex items-center justify-center">
                                Contact Us
                            </Link>
                        </motion.div>
                    </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-white transform skew-y-2 -translate-y-1/2"></div>
            </section>

            {/* Features Section */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
                            Why Choose Watan Travels?
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            We provide exceptional service with attention to detail and commitment to excellence.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: <Globe className="h-12 w-12 text-blue-600" />,
                                title: "Global Reach",
                                description: "Services available across multiple countries with international standards"
                            },
                            {
                                icon: <Shield className="h-12 w-12 text-blue-600" />,
                                title: "Secure & Reliable",
                                description: "Your documents and transactions are protected with highest security measures"
                            },
                            {
                                icon: <Clock className="h-12 w-12 text-blue-600" />,
                                title: "Fast Processing",
                                description: "Quick turnaround times for all your travel documentation needs"
                            }
                        ].map((feature, index) => (
                            <motion.div
                                key={index}
                                className="text-center p-8 rounded-xl bg-gradient-to-b from-blue-50 to-white shadow-lg border border-blue-100"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 mb-6">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                                <p className="text-gray-600">{feature.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Preview */}
            <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
                            Our Premium Services
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Comprehensive travel solutions tailored to your specific needs.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Visa Processing",
                                description: "Expert assistance with visa applications for all major countries",
                                icon: "🛂"
                            },
                            {
                                title: "Passport Services",
                                description: "New applications, renewals, and emergency passport services",
                                icon: "📘"
                            },
                            {
                                title: "PAN Card Services",
                                description: "Quick and hassle-free PAN card application and correction",
                                icon: "💳"
                            },
                            {
                                title: "Money Transfer",
                                description: "Secure and efficient international money transfer solutions",
                                icon: "💸"
                            },
                            {
                                title: "Travel Insurance",
                                description: "Comprehensive travel insurance plans for your peace of mind",
                                icon: "🛡️"
                            },
                            {
                                title: "Flight Booking",
                                description: "Best deals on domestic and international flight bookings",
                                icon: "✈️"
                            }
                        ].map((service, index) => (
                            <motion.div
                                key={index}
                                className="card p-6 text-center group hover:transform hover:scale-105 transition-all duration-300"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <div className="text-4xl mb-4">{service.icon}</div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                                <p className="text-gray-600 mb-4">{service.description}</p>
                                <Link
                                    to="/services"
                                    className="inline-flex items-center text-blue-600 font-medium group-hover:text-blue-700 transition-colors duration-200"
                                >
                                    Learn more <ArrowRight className="ml-1 h-4 w-4" />
                                </Link>
                            </motion.div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Link to="/services" className="btn-primary">
                            View All Services
                        </Link>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
                            What Our Clients Say
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Trusted by thousands of satisfied customers worldwide.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[1, 2, 3].map((item) => (
                            <motion.div
                                key={item}
                                className="card p-6"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: item * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <div className="flex items-center mb-4">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star key={star} className="h-5 w-5 text-yellow-400 fill-current" />
                                    ))}
                                </div>
                                <p className="text-gray-600 mb-4">
                                    "Watan Travels made my visa process incredibly smooth. Their team was professional and responsive throughout the entire process."
                                </p>
                                <div className="flex items-center">
                                    <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center text-white font-bold mr-3">
                                        {item === 1 ? 'A' : item === 2 ? 'M' : 'R'}
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900">
                                            {item === 1 ? 'Ahmed Khan' : item === 2 ? 'Maria Smith' : 'Robert Johnson'}
                                        </h4>
                                        <p className="text-sm text-gray-500">Satisfied Client</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
                        Ready to Begin Your Journey?
                    </h2>
                    <p className="text-xl mb-8 max-w-3xl mx-auto text-blue-100">
                        Contact us today and let our experts handle all your travel needs with precision and care.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/contact" className="btn-secondary">
                            Get In Touch
                        </Link>
                        <Link to="/services" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-700 font-medium py-3 px-6 rounded-lg transition-all duration-300">
                            Explore Services
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}