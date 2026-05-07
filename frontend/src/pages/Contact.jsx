import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, MessageSquare, User, Mail as MailIcon } from 'lucide-react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <div
        className="relative text-white py-16 bg-cover bg-center"
        style={{
          backgroundImage: `url('/images/homeBackground3.jpeg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl max-w-2xl mx-auto">
            We'd love to hear from you. Get in touch with our team.
          </p>
        </div>
      </div>

      {/* Contact Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Contact Info Cards */}
            <div className="bg-orange-50 rounded-xl p-6 text-center hover:shadow-lg transition">
              <Phone className="w-10 h-10 text-orange-600 mx-auto mb-3" />
              <h3 className="font-bold text-lg mb-2">Phone</h3>
              <p className="text-gray-600">(551) 213-2900</p>
              <p className="text-gray-500 text-sm">Mon-Fri, 9am - 6pm</p>
            </div>

            <div className="bg-orange-50 rounded-xl p-6 text-center hover:shadow-lg transition">
              <Mail className="w-10 h-10 text-orange-600 mx-auto mb-3" />
              <h3 className="font-bold text-lg mb-2">Email</h3>
              <p className="text-gray-600">info@apartmentfinder.com</p>
              <p className="text-gray-600">support@apartmentfinder.com</p>
            </div>

            <div className="bg-orange-50 rounded-xl p-6 text-center hover:shadow-lg transition">
              <MapPin className="w-10 h-10 text-orange-600 mx-auto mb-3" />
              <h3 className="font-bold text-lg mb-2">Office</h3>
              <p className="text-gray-600">123 Real Estate Ave</p>
              <p className="text-gray-600">New York, NY 10001</p>
            </div>
          </div>

          {/* Contact Form and Map */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Send us a Message
              </h2>
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Your Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500"
                        placeholder="John Doe"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <MailIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-gray-700 font-semibold mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500"
                    placeholder="How can we help you?"
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-gray-700 font-semibold mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500 resize-none"
                    placeholder="Write your message here..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-orange-600 text-white py-3 rounded-lg hover:bg-orange-700 transition flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" /> Send Message
                </button>
              </form>
            </div>

            {/* Office Hours & Map Placeholder */}
            <div>
              <div className="bg-gray-100 rounded-xl p-8 mb-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  Office Hours
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Monday - Friday</span>
                    <span className="font-semibold">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Saturday</span>
                    <span className="font-semibold">10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Sunday</span>
                    <span className="font-semibold text-orange-600">
                      Closed
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-100 rounded-xl p-8">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  Our Location
                </h3>
                <div className="bg-gray-300 h-48 rounded-lg flex items-center justify-center text-gray-500">
                  Map View - 123 Real Estate Ave, NY
                </div>
                <p className="text-sm text-gray-500 mt-4 text-center">
                  Visit our office for a personal consultation
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
