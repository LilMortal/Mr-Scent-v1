import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Globe, Heart, Sparkles, Shield } from 'lucide-react';

const AboutPage: React.FC = () => {
  const values = [
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'We source only the finest fragrances from renowned perfume houses worldwide.'
    },
    {
      icon: Users,
      title: 'Personal Service',
      description: 'Our fragrance experts provide personalized recommendations for every customer.'
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'Bringing luxury fragrances from around the world to your doorstep.'
    },
    {
      icon: Heart,
      title: 'Passion Driven',
      description: 'Our love for the art of perfumery drives everything we do.'
    },
    {
      icon: Sparkles,
      title: 'Curated Collection',
      description: 'Every fragrance is carefully selected for its exceptional quality and character.'
    },
    {
      icon: Shield,
      title: 'Authenticity Guaranteed',
      description: '100% authentic products with full manufacturer warranties.'
    }
  ];

  const timeline = [
    {
      year: '2018',
      title: 'The Beginning',
      description: 'Founded with a passion for luxury fragrances and a vision to make premium scents accessible.'
    },
    {
      year: '2019',
      title: 'Expansion',
      description: 'Expanded our collection to include rare attars and exclusive oud fragrances.'
    },
    {
      year: '2020',
      title: 'Digital Growth',
      description: 'Launched our e-commerce platform to serve customers worldwide.'
    },
    {
      year: '2021',
      title: 'Expert Recognition',
      description: 'Recognized as a premium fragrance retailer by leading industry publications.'
    },
    {
      year: '2023',
      title: 'Global Presence',
      description: 'Now serving customers in over 50 countries with same-day delivery in major cities.'
    },
    {
      year: '2024',
      title: 'Innovation',
      description: 'Introduced personalized fragrance profiling and AI-powered scent recommendations.'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      {/* Hero Section */}
      <section className="relative py-20">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1040173/pexels-photo-1040173.jpeg?auto=compress&cs=tinysrgb&w=1920)'
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Our <span className="text-gold">Story</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              At Mr Scent, we believe that fragrance is more than just a scent—it's an art form, 
              a memory maker, and a personal signature that accompanies you through life's most precious moments.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold text-white mb-6">Our Mission</h2>
              <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                We are dedicated to bringing you the world's finest fragrances, from iconic designer 
                perfumes to rare traditional attars and premium oud collections. Our mission is to make 
                luxury accessible while maintaining the highest standards of authenticity and quality.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                Every fragrance in our collection tells a story. We carefully curate each scent, 
                ensuring that whether you're seeking a signature fragrance or exploring new olfactory 
                territories, you'll find something that resonates with your unique personality and style.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <img
                src="https://images.pexels.com/photos/1031698/pexels-photo-1031698.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Luxury perfume collection"
                className="rounded-lg shadow-2xl"
              />
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-gold rounded-full opacity-20"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-white mb-4">Our Values</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              These core principles guide everything we do, from sourcing fragrances to serving our customers.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-900 rounded-lg p-6 text-center hover:transform hover:scale-105 transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gold text-black rounded-full mb-4">
                  <value.icon size={24} />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{value.title}</h3>
                <p className="text-gray-400">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-white mb-4">Our Journey</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              From a small passion project to a globally recognized fragrance destination.
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gold hidden lg:block"></div>
            
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-center ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'lg:pr-8' : 'lg:pl-8'}`}>
                    <div className="bg-black rounded-lg p-6 border border-gray-800">
                      <div className="flex items-center mb-4">
                        <div className="bg-gold text-black px-3 py-1 rounded-full text-sm font-semibold">
                          {item.year}
                        </div>
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-3">{item.title}</h3>
                      <p className="text-gray-400">{item.description}</p>
                    </div>
                  </div>
                  
                  {/* Timeline dot */}
                  <div className="hidden lg:block w-4 h-4 bg-gold rounded-full border-4 border-black"></div>
                  
                  <div className="flex-1"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-white mb-4">Meet Our Team</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Our passionate team of fragrance experts is here to guide you on your scent journey.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Johnson',
                role: 'Master Perfumer',
                image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=500',
                bio: '15+ years creating signature scents for luxury brands'
              },
              {
                name: 'Ahmed Al-Rashid',
                role: 'Oud Specialist',
                image: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=500',
                bio: 'Expert in traditional Middle Eastern fragrance artistry'
              },
              {
                name: 'Emma Chen',
                role: 'Customer Experience Director',
                image: 'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=500',
                bio: 'Dedicated to helping customers find their perfect scent'
              }
            ].map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold text-white mb-2">{member.name}</h3>
                <p className="text-gold font-medium mb-2">{member.role}</p>
                <p className="text-gray-400 text-sm">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-gold to-yellow-500">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-3xl font-bold text-black mb-4">Ready to Discover Your Signature Scent?</h2>
            <p className="text-black opacity-80 text-lg mb-8">
              Let our fragrance experts help you find the perfect fragrance that tells your story.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/shop"
                className="inline-block px-8 py-3 bg-black text-gold font-semibold rounded-full hover:bg-gray-900 transition-colors"
              >
                Explore Our Collection
              </a>
              <a
                href="/contact"
                className="inline-block px-8 py-3 border-2 border-black text-black font-semibold rounded-full hover:bg-black hover:text-gold transition-colors"
              >
                Get Personal Consultation
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;