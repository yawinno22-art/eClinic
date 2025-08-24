import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, 
  Users, 
  Heart, 
  MapPin, 
  Phone, 
  Star,
  ArrowRight,
  CheckCircle,
  Shield,
  Clock
} from 'lucide-react';

const Landing: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                Quality Healthcare
                <span className="text-green-500 block">At Your Fingertips</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Connect with certified doctors, book appointments, and access health resources 
                tailored for Ghana. Your health journey starts here.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/register"
                  className="bg-green-500 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-600 transition-colors inline-flex items-center justify-center"
                >
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link
                  to="/hospitals"
                  className="border-2 border-green-500 text-green-500 px-8 py-4 rounded-lg font-semibold hover:bg-green-50 transition-colors inline-flex items-center justify-center"
                >
                  Find Hospitals
                  <MapPin className="ml-2 h-5 w-5" />
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg"
                alt="Healthcare in Ghana"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="bg-green-500 p-2 rounded-lg">
                    <Heart className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">24/7 Support</p>
                    <p className="text-gray-600 text-sm">Emergency hotline: 112</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="p-6">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-green-500" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">500+</h3>
              <p className="text-gray-600">Certified Doctors</p>
            </div>
            <div className="p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-8 w-8 text-blue-500" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">10k+</h3>
              <p className="text-gray-600">Appointments Booked</p>
            </div>
            <div className="p-6">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-purple-500" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">200+</h3>
              <p className="text-gray-600">Partner Hospitals</p>
            </div>
            <div className="p-6">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-red-500" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">98%</h3>
              <p className="text-gray-600">Patient Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose eClinic GH?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're revolutionizing healthcare access in Ghana with modern technology 
              and local expertise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow">
              <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <Calendar className="h-6 w-6 text-green-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Easy Booking</h3>
              <p className="text-gray-600 mb-4">
                Book appointments with certified doctors across Ghana in just a few clicks. 
                No more long queues or waiting times.
              </p>
              <div className="space-y-2">
                <div className="flex items-center text-green-500">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  <span className="text-sm">Instant confirmation</span>
                </div>
                <div className="flex items-center text-green-500">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  <span className="text-sm">SMS reminders</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <Shield className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Verified Doctors</h3>
              <p className="text-gray-600 mb-4">
                All our doctors are verified by the Medical and Dental Council of Ghana. 
                Your health is in safe hands.
              </p>
              <div className="space-y-2">
                <div className="flex items-center text-blue-500">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  <span className="text-sm">Licensed professionals</span>
                </div>
                <div className="flex items-center text-blue-500">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  <span className="text-sm">Patient reviews</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow">
              <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <Clock className="h-6 w-6 text-purple-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">24/7 Support</h3>
              <p className="text-gray-600 mb-4">
                Access health tips, emergency contacts, and support whenever you need it. 
                Healthcare doesn't sleep.
              </p>
              <div className="space-y-2">
                <div className="flex items-center text-purple-500">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  <span className="text-sm">Emergency hotline</span>
                </div>
                <div className="flex items-center text-purple-500">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  <span className="text-sm">Health resources</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Health Tips Preview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Health Tips for Ghana
            </h2>
            <p className="text-xl text-gray-600">
              Stay informed with health advice tailored for Ghanaian conditions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Malaria Prevention</h3>
              <p className="text-gray-600 mb-4">
                Learn how to protect yourself and your family from malaria during the rainy season.
              </p>
              <Link to="/health-tips" className="text-green-500 font-semibold hover:underline">
                Read More →
              </Link>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">NHIS Benefits</h3>
              <p className="text-gray-600 mb-4">
                Understand your National Health Insurance benefits and how to maximize them.
              </p>
              <Link to="/health-tips" className="text-blue-500 font-semibold hover:underline">
                Read More →
              </Link>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Cholera Awareness</h3>
              <p className="text-gray-600 mb-4">
                Important information about cholera prevention and safe water practices.
              </p>
              <Link to="/health-tips" className="text-purple-500 font-semibold hover:underline">
                Read More →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Section */}
      <section className="py-16 bg-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Emergency Contacts
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Keep these important numbers handy for emergencies
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <Phone className="h-8 w-8 text-red-500 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">Ambulance</h3>
                <p className="text-2xl font-bold text-red-500">112</p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm">
                <Phone className="h-8 w-8 text-blue-500 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">Police</h3>
                <p className="text-2xl font-bold text-blue-500">191</p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm">
                <Phone className="h-8 w-8 text-orange-500 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">Fire Service</h3>
                <p className="text-2xl font-bold text-orange-500">192</p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm">
                <Heart className="h-8 w-8 text-green-500 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">NHIS</h3>
                <p className="text-lg font-bold text-green-500">0302-741800</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-500 to-blue-500">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Take Control of Your Health?
          </h2>
          <p className="text-xl text-green-100 mb-8">
            Join thousands of Ghanaians who trust eClinic GH for their healthcare needs.
          </p>
          <Link
            to="/register"
            className="bg-white text-green-500 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center"
          >
            Sign Up Today
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Landing;