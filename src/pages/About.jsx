
import React from "react";
import { Award, Target, Shield, Users, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

const values = [
  {
    icon: Award,
    title: "Quality Excellence",
    description: "We use premium-grade steel and follow international quality standards in all our products"
  },
  {
    icon: Shield,
    title: "Safety First",
    description: "All our racking systems comply with strict safety regulations and undergo rigorous testing"
  },
  {
    icon: Users,
    title: "Customer Focus",
    description: "Your satisfaction is our priority. We provide personalized solutions and dedicated support"
  },
  {
    icon: Target,
    title: "Innovation",
    description: "We continuously innovate to bring you the latest storage solutions and technologies"
  }
];

const certifications = [
  "ISO 9001:2015 Certified",
  "SEMA Approved",
  "CE Certified Products",
  "UAE Safety Standards Compliant"
];

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-slate-900 to-blue-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl font-bold text-white mb-6">
              About Us
            </h1>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto">
              Leading the storage solutions industry in the UAE for over 40 years
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Who We Are
              </h2>
              <div className="space-y-4 text-lg text-gray-600">
                <p>
                  We are a premier provider of warehouse racking, retail shelving, and office storage solutions in the UAE. With over 40 years of experience since 1986, we have established ourselves as a trusted partner for businesses seeking reliable and efficient storage systems.
                </p>
                <p>
                  Our expertise spans across multiple industries including logistics, retail, manufacturing, and commercial sectors. We specialize in steel shelving and racking systems that are engineered for durability, designed for maximum space utilization, and built to last.
                </p>
                <p>
                  From initial consultation to final installation, our team of experienced professionals ensures that every project is executed with precision and meets the highest standards of quality and safety.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1628178144078-43d9396e9565?w=800"
                alt="Modern warehouse racking systems"
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mb-4">
                      <value.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {value.title}
                    </h3>
                    <p className="text-gray-600">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-blue-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              Certifications & Standards
            </h2>
            <p className="text-xl text-blue-200">
              Committed to quality and compliance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center"
              >
                <CheckCircle className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                <p className="text-white font-semibold">{cert}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Partner With Us?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Expert Consultation",
                description: "Free site surveys and professional design recommendations tailored to your space and requirements"
              },
              {
                title: "Premium Quality",
                description: "High-grade steel construction with powder-coated finishes for long-lasting durability"
              },
              {
                title: "Complete Service",
                description: "From design and manufacturing to delivery and installation - we handle everything"
              },
              {
                title: "Competitive Pricing",
                description: "Best value for money without compromising on quality or service standards"
              },
              {
                title: "Quick Turnaround",
                description: "Efficient project execution with timely delivery and professional installation"
              },
              {
                title: "After-Sales Support",
                description: "Comprehensive warranty and ongoing maintenance support for peace of mind"
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">{index + 1}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
