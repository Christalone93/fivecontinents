
import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

const solutions = [
  {
    category: "Warehouse Racking Systems",
    items: [
      {
        name: "Selective Pallet Racking",
        description: "Most versatile and economical racking system. Direct access to every pallet. Ideal for warehouses with diverse product ranges.",
        features: ["Easy installation", "Adjustable beam levels", "FIFO inventory management", "High accessibility"],
        image: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=600"
      },
      {
        name: "Drive-In Racking",
        description: "High-density storage solution for homogeneous products. Maximizes space utilization with LIFO system.",
        features: ["Space optimization", "High storage density", "Cost-effective", "Ideal for cold storage"],
        image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600"
      },
      {
        name: "Cantilever Racking",
        description: "Perfect for long, bulky items like pipes, timber, and steel bars. No front columns for easy loading.",
        features: ["Long item storage", "Easy access", "Adjustable arms", "Heavy-duty capacity"],
        image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68db677b54bbd20d083b4bd2/9645af3a1_Cantilever-Racking.jpg"
      },
      {
        name: "Mezzanine Flooring",
        description: "Double your storage space by utilizing vertical height. Creates an additional floor level in your warehouse.",
        features: ["Maximize vertical space", "Customizable design", "Cost-effective expansion", "Multi-level storage"],
        image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68db677b54bbd20d083b4bd2/b9ca8819a_mezzanine-floors.jpg"
      }
    ]
  },
  {
    category: "Retail Shelving Solutions",
    items: [
      {
        name: "Supermarket Gondola Shelving",
        description: "Versatile retail display system for supermarkets and hypermarkets. Modular design for easy reconfiguration.",
        features: ["Flexible configuration", "Heavy-duty construction", "Powder-coated finish", "Easy assembly"],
        image: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=600"
      },
      {
        name: "Wall Shelving Systems",
        description: "Space-efficient wall-mounted shelving for retail stores. Maximizes display area while maintaining accessibility.",
        features: ["Wall-mounted design", "Adjustable shelves", "Multiple finishes", "Easy installation"],
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600"
      },
      {
        name: "Display Racks",
        description: "Eye-catching display solutions for promotional items and featured products. Enhances product visibility.",
        features: ["Attractive design", "Strategic placement", "Promotional displays", "Branding options"],
        image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=600"
      }
    ]
  },
  {
    category: "Office Storage Solutions",
    items: [
      {
        name: "Office Shelving Units",
        description: "Contemporary storage solutions for modern offices. Combines functionality with aesthetic appeal.",
        features: ["Modern design", "Multiple sizes", "Durable construction", "Professional finish"],
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600"
      },
      {
        name: "Filing Systems",
        description: "Organized document storage solutions. Mobile and static options available for efficient file management.",
        features: ["Secure storage", "Easy access", "Space-saving", "Lockable options"],
        image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600"
      },
      {
        name: "Industrial Shelving",
        description: "Heavy-duty boltless shelving for workshops and industrial spaces. Quick assembly and adjustment.",
        features: ["Boltless assembly", "Heavy-duty capacity", "Adjustable levels", "Corrosion-resistant"],
        image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=600"
      }
    ]
  }
];

export default function Solutions() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-blue-900 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl font-bold text-white mb-6">
              Our Solutions
            </h1>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto">
              Comprehensive range of steel shelving and racking solutions designed to optimize your storage space and enhance operational efficiency
            </p>
          </motion.div>
        </div>
      </section>

      {/* Solutions Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {solutions.map((category, categoryIndex) => (
            <div key={category.category} className="mb-20">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-12"
              >
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                  {category.category}
                </h2>
                <div className="w-24 h-1 bg-orange-500 rounded-full"></div>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.items.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card className="overflow-hidden hover:shadow-2xl transition-shadow duration-300 h-full group">
                      <div className="relative h-56 overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute top-4 right-4">
                          <Badge className="bg-orange-500 text-white">Featured</Badge>
                        </div>
                      </div>
                      <CardHeader>
                        <CardTitle className="text-xl text-gray-900">
                          {item.name}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-600 mb-4">
                          {item.description}
                        </p>
                        <div className="space-y-2">
                          <p className="font-semibold text-sm text-gray-900 mb-2">Key Features:</p>
                          {item.features.map((feature) => (
                            <div key={feature} className="flex items-start gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 flex-shrink-0" />
                              <span className="text-sm text-gray-600">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Need a Custom Solution?
          </h2>
          <p className="text-xl text-blue-200 mb-8">
            Our team of experts can design and implement tailored storage solutions for your specific requirements
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+971xxxxxxxxx" className="inline-block">
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors">
                Call Us Now
              </button>
            </a>
            <a href="mailto:info@rackingandshelving.ae" className="inline-block">
              <button className="bg-white text-blue-900 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-colors">
                Email Us
              </button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
