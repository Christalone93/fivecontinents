
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, Award, Users, Building2, Package, ShoppingCart, Briefcase, TrendingUp, Shield, Wrench, Clock, Monitor, Lightbulb, Layers } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";

const services = [
  {
    icon: Package,
    title: "Warehouse Racking Systems",
    description: "Heavy-duty pallet racking, selective racking, drive-in systems, and cantilever racking for optimal warehouse storage",
    image: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=600",
    color: "from-blue-500 to-blue-600"
  },
  {
    icon: ShoppingCart,
    title: "Retail Shelving Solutions",
    description: "Supermarket gondolas, wall shelving, display racks, and retail fixtures for enhanced product presentation",
    image: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=600",
    color: "from-orange-500 to-orange-600"
  },
  {
    icon: Wrench,
    title: "Workshop Equipment",
    description: "Complete workshop storage solutions including tool cabinets, workbenches, and equipment organization systems",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68db677b54bbd20d083b4bd2/4cae1c4ec_workshopequipment-solution-Dtdn4FmT.jpg",
    color: "from-gray-500 to-gray-600"
  },
  {
    icon: Briefcase,
    title: "Office Solutions",
    description: "Modern office furniture and storage solutions that create productive and comfortable work environments",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68db677b54bbd20d083b4bd2/6e6c12669_office-solution-uRhPB_lj.jpg",
    color: "from-purple-500 to-purple-600"
  },
  {
    icon: Lightbulb,
    title: "Interior Solutions",
    description: "Complete interior design and fit-out services for corporate spaces, creating inspiring work environments",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68db677b54bbd20d083b4bd2/853b159b4_interior-solution-D_4eniWW.jpg",
    color: "from-teal-500 to-teal-600"
  },
  {
    icon: Monitor,
    title: "IT Solutions",
    description: "Comprehensive IT infrastructure design and implementation for modern business environments",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68db677b54bbd20d083b4bd2/9d4c5d473_it-solution-CQHqnIkN.jpg",
    color: "from-indigo-500 to-indigo-600"
  }
];

const features = [
  {
    icon: Shield,
    title: "Premium Quality",
    description: "High-grade steel construction with superior powder coating for maximum durability"
  },
  {
    icon: Wrench,
    title: "Custom Solutions",
    description: "Tailored designs to match your specific space and storage requirements"
  },
  {
    icon: Award,
    title: "Certified Standards",
    description: "Compliant with international safety standards and UAE regulations"
  },
  {
    icon: Clock,
    title: "Fast Delivery",
    description: "Quick turnaround times with professional installation services"
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Experienced professionals providing consultation and support"
  },
  {
    icon: TrendingUp,
    title: "Best Value",
    description: "Competitive pricing without compromising on quality or service"
  }
];

const stats = [
  { value: "40+", label: "Years of Excellence" },
  { value: "500+", label: "Satisfied Clients" },
  { value: "1000+", label: "Projects Delivered" },
  { value: "100%", label: "Quality Assured" },
];

const products = [
  {
    name: "Selective Pallet Racking",
    image: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=500",
    description: "Most versatile warehouse storage system"
  },
  {
    name: "Drive-In Racking",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=500",
    description: "High-density storage solution"
  },
  {
    name: "Cantilever Racking",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68db677b54bbd20d083b4bd2/9645af3a1_Cantilever-Racking.jpg",
    description: "Perfect for long items"
  },
  {
    name: "Retail Gondola",
    image: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=500",
    description: "Complete retail display system"
  },
  {
    name: "Mezzanine Flooring",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68db677b54bbd20d083b4bd2/b9ca8819a_mezzanine-floors.jpg",
    description: "Double your floor space"
  },
  {
    name: "Office Shelving",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=500",
    description: "Modern workspace storage"
  }
];

const rotatingPhrases = [
  "Modern Storage Solutions",
  "Enhanced Retail Displays",
  "Efficient Office Interiors"
];

export default function Home() {
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPhraseIndex((prevIndex) => (prevIndex + 1) % rotatingPhrases.length);
    }, 3000); // Change phrase every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68db677b54bbd20d083b4bd2/54b9367b1_hero-warehouse-DdBpVMdl.jpg')] bg-cover bg-center opacity-30" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-6"
            >
              <Badge className="bg-orange-500 hover:bg-orange-600 text-white text-lg px-6 py-2 font-semibold">
                <Award className="w-5 h-5 mr-2" />
                40+ Years of Excellence
              </Badge>
            </motion.div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight">
              Transform Your Space with
              <span className="block mt-2 pb-8" style={{ minHeight: '1.9em' }}>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentPhraseIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                    className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600 pb-2"
                  >
                    {rotatingPhrases[currentPhraseIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-300 mb-8 max-w-3xl">
              Leading provider of warehouse, retail, and office solutions across the Middle East and Africa.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to={createPageUrl("Solutions")}>
                <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white text-lg px-8 py-6 w-full sm:w-auto">
                  View Our Solutions
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to={createPageUrl("Contact")}>
                <Button size="lg" className="!bg-transparent border-2 border-white text-white hover:bg-white/10 text-lg px-8 py-6 w-full sm:w-auto">
                  Request a Quote
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-blue-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 text-sm md:text-base">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Ribbon Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center md:text-left"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-500 rounded-full mb-4">
                <Building2 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">WHO WE ARE</h3>
              <p className="text-blue-200 leading-relaxed">
                A leading provider of warehouse & shelving solutions, retail solutions, office interior solutions and IT infrastructure solutions since 1986 based out of Sharjah.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="text-center md:text-left"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-500 rounded-full mb-4">
                <Layers className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">WHAT WE DO</h3>
              <p className="text-blue-200 leading-relaxed">
                We redesign your space starting with space planning, space designing, interior designing, shelving and storage setup to designing and setting up the IT infrastructure.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center md:text-left"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-500 rounded-full mb-4">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">HOW WE DO IT</h3>
              <p className="text-blue-200 leading-relaxed">
                We study the requirements, assess the needs of the customer, the application, the budget and specify the solution matching the needs and requirements of the client.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Our Solutions
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Comprehensive solutions engineered for durability, designed for efficiency
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className={`absolute bottom-4 left-4 w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center`}>
                      <service.icon className="w-7 h-7 text-white" />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Featured Products
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Explore our wide range of storage and shelving solutions
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                    <p className="text-sm text-gray-200">{product.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to={createPageUrl("Solutions")}>
              <Button size="lg" className="bg-blue-900 hover:bg-blue-800 text-white">
                View All Products
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Why Choose Five Continents Group?
              </h2>
              <p className="text-xl text-blue-200 max-w-3xl mx-auto">
                Commitment to quality, innovation, and customer satisfaction since 1986
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-orange-500 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-blue-200">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Your Trusted Storage Partner Since 1986
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Five Continents Group is the leading provider of warehouse racking, retail shelving, office storage solutions, and IT infrastructure in the UAE. Based in Sharjah Industrial Area No 2, we have successfully completed over 1000 projects across diverse industries.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                We specialize in premium quality steel shelving and racking systems that are engineered for maximum durability and designed to optimize your storage space. From consultation to installation, our expert team ensures every project exceeds expectations.
              </p>
              <div className="space-y-3 mb-8">
                {[
                  "ISO 9001:2015 Certified",
                  "CE Certified Products",
                  "SEMA Approved Systems",
                  "Compliance with UAE Safety Standards",
                  "Expert Design & Installation",
                  "Comprehensive After-Sales Support"
                ].map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle className="w-6 h-6 text-orange-500 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </motion.div>
                ))}
              </div>
              <Link to={createPageUrl("About")}>
                <Button size="lg" variant="outline" className="border-2 border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white">
                  Learn More About Us
                </Button>
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1553413077-190dd305871c?w=800"
                  alt="Warehouse facility"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-orange-500 text-white p-6 rounded-xl shadow-xl">
                <div className="text-4xl font-bold mb-1">40+</div>
                <div className="text-sm">Years of Excellence</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Industries We Serve
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Providing specialized storage solutions across multiple sectors
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              "Logistics & Warehousing",
              "Retail & Supermarkets",
              "Manufacturing",
              "E-commerce",
              "Cold Storage",
              "Automotive",
              "Pharmaceuticals",
              "Food & Beverage"
            ].map((industry, index) => (
              <motion.div
                key={industry}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <Building2 className="w-10 h-10 text-orange-500 mx-auto mb-3" />
                <p className="font-semibold text-gray-900">{industry}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-orange-600">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Optimize Your Storage Space?
            </h2>
            <p className="text-xl text-orange-100 mb-8 max-w-3xl mx-auto">
              Contact Five Continents Group today for a free consultation and customized quote. Our team of experts is ready to design the perfect storage solution for your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to={createPageUrl("Contact")}>
                <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100 text-lg px-8 py-6 w-full sm:w-auto">
                  Request a Quote
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <a href="tel:+97165321634">
                <Button size="lg" variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-white/10 text-lg px-8 py-6 w-full sm:w-auto">
                  Call Us Now
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
