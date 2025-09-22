import { motion } from 'framer-motion';
import {
    CreditCard,
    Plane,
    Shield,
    Globe,
    FileText,
    Send,
    CheckCircle
} from 'lucide-react';

export default function Services() {
    const services = [
        {
            icon: <FileText className="h-8 w-8 text-blue-600" />,
            title: "Visa Processing",
            description: "Comprehensive visa assistance for tourism, business, study, and work purposes",
            features: ["Document preparation", "Application submission", "Follow-up services", "Expert consultation"],
            price: "Starting at $99"
        },
        {
            icon: <CreditCard className="h-8 w-8 text-blue-600" />,
            title: "Passport Services",
            description: "End-to-end passport application, renewal, and correction services",
            features: ["New application", "Renewal services", "Data correction", "Emergency processing"],
            price: "Starting at $49"
        },
        {
            icon: <Shield className="h-8 w-8 text-blue-600" />,
            title: "PAN Card Services",
            description: "Quick and reliable PAN card application and correction services",
            features: ["New application", "Correction requests", "Duplicate issuance", "Fast-track processing"],
            price: "Starting at $29"
        },
        {
            icon: <Send className="h-8 w-8 text-blue-600" />,
            title: "Money Transfer",
            description: "Secure and efficient international money transfer solutions",
            features: ["Competitive rates", "Multiple currencies", "Quick processing", "24/7 support"],
            price: "Low fees, competitive rates"
        },
        {
            icon: <Plane className="h-8 w-8 text-blue-600" />,
            title: "Flight Booking",
            description: "Best deals on domestic and international flight bookings",
            features: ["Best price guarantee", "Flexible bookings", "24/7 support", "Multi-airline options"],
            price: "No booking fees"
        },
        {
            icon: <Globe className="h-8 w-8 text-blue-600" />,
            title: "Travel Insurance",
            description: "Comprehensive travel insurance for your peace of mind",
            features: ["Medical coverage", "Trip cancellation", "Lost luggage", "24/7 assistance"],
            price: "Starting at $15"
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.h1
                        className="text-4xl md:text-5xl font-serif font-bold mb-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        Our Services
                    </motion.h1>
                    <motion.p
                        className="text-xl text-blue-100 max-w-3xl mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        Comprehensive travel and documentation solutions tailored to your needs
                    </motion.p>
                </div>
            </div>

            {/* Services Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            className="card p-6 group hover:shadow-xl transition-all duration-300"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -5 }}
                        >
                            <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-blue-100 group-hover:bg-blue-200 transition-colors duration-300 mb-4">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                            <p className="text-gray-600 mb-4">{service.description}</p>

                            <div className="mb-4">
                                <h4 className="font-medium text-gray-900 mb-2">Includes:</h4>
                                <ul className="space-y-1">
                                    {service.features.map((feature, i) => (
                                        <li key={i} className="flex items-center text-sm text-gray-600">
                                            <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="mt-4 pt-4 border-t border-gray-100">
                                <p className="text-lg font-semibold text-blue-700">{service.price}</p>
                            </div>

                            <button className="w-full mt-4 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200">
                                Get Started
                            </button>
                        </motion.div>
                    ))}
                </div>

                {/* CTA Section */}
                <motion.div
                    className="mt-16 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white text-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-2xl md:text-3xl font-serif font-bold mb-4">
                        Need a Custom Solution?
                    </h2>
                    <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
                        We understand that every client has unique needs. Contact us for personalized service packages
                        tailored to your specific requirements.
                    </p>
                    <button className="bg-white text-blue-700 font-medium py-3 px-8 rounded-lg hover:bg-blue-50 transition-colors duration-200">
                        Contact Our Team
                    </button>
                </motion.div>
            </div>
        </div>
    );
}