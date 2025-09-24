import React from 'react';
import { Users, Heart, Truck, Shield } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-black via-red-900 to-black text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About AnimeStore</h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            We're passionate anime fans dedicated to bringing you the finest authentic merchandise 
            and original artwork from the world of anime.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4">
                Founded in 2025 by a group of dedicated anime enthusiasts, AnimeStore began as a small 
                passion project to share our love for anime culture with fellow fans around the world.
              </p>
              <p className="text-gray-600 mb-4">
                What started as a collection of hand-drawn character sketches has grown into a comprehensive 
                marketplace featuring premium clothing, exclusive artwork, and unique merchandise from your 
                favorite anime series.
              </p>
              <p className="text-gray-600">
                Every product in our store is carefully curated and quality-tested to ensure you receive 
                only the best anime merchandise that truly represents the spirit of the shows we all love.
              </p>
            </div>
            <div className="bg-gradient-to-br from-red-100 to-red-300 rounded-lg p-8 h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🎌</div>
                <h3 className="text-2xl font-bold text-red-800 mb-2">Born from Passion</h3>
                <p className="text-white-600">Created by anime fans, for anime fans</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What We Stand For</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our core values guide everything we do, from product selection to customer service
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="text-red-600" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Authenticity</h3>
              <p className="text-gray-600">
                Every product is genuine and represents the true spirit of anime culture
              </p>
            </div>

            <div className="text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-red-600" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Community</h3>
              <p className="text-gray-600">
                Building connections between anime fans across the globe
              </p>
            </div>

            <div className="text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-red-600" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Quality</h3>
              <p className="text-gray-600">
                Premium materials and craftsmanship in every single product
              </p>
            </div>

            <div className="text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="text-red-600" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Service</h3>
              <p className="text-gray-600">
                Fast, reliable shipping and exceptional customer support
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The passionate individuals behind AnimeStore who make it all possible
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-gradient-to-br from-red-200 to-red-300 w-32 h-32 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-4xl">👨‍💻</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Harsh Yaduvanshi</h3>
              <p className="text-red-600 font-medium mb-2">Founder & CEO</p>
              <p className="text-gray-600 text-sm">
                Longtime anime fan with 5+ years of collecting experience
              </p>
            </div>

            <div className="text-center">
              <div className="bg-gradient-to-br from-red-200 to-red-300 w-32 h-32 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-4xl">👩‍🎨</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Harsh Yaduvashi</h3>
              <p className="text-red-600 font-medium mb-2">Head of Design</p>
              <p className="text-gray-600 text-sm">
                Professional artist specializing in anime-style illustrations
              </p>
            </div>

            <div className="text-center">
              <div className="bg-gradient-to-br from-red-200 to-red-300 w-32 h-32 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-4xl">👨‍📦</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">To be Announced</h3>
              <p className="text-red-600 font-medium mb-2">Operations Manager</p>
              <p className="text-gray-600 text-sm">
                Ensures every order is perfectly packaged and delivered
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-red-600 to-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Join Our Community</h2>
          <p className="text-xl text-red-200 mb-8 max-w-2xl mx-auto">
            Become part of a growing community of anime enthusiasts who appreciate 
            quality merchandise and authentic designs.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-white bg-opacity-20 px-6 py-3 rounded-full">
              <span className="font-semibold">7,800+ Happy Customers</span>
            </div>
            <div className="bg-white bg-opacity-20 px-6 py-3 rounded-full">
              <span className="font-semibold">599+ Unique Products</span>
            </div>
            <div className="bg-white bg-opacity-20 px-6 py-3 rounded-full">
              <span className="font-semibold">Worldwide Shipping</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;