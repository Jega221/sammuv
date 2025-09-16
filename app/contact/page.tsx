import React from 'react';

const Contact = () => {
  return (
    <section className="bg-[#F1F7F5] py-40 min-h-screen">
      <div className="container mx-auto px-4 md:px-12 flex flex-col lg:flex-row justify-between lg:space-x-12">
        {/* Left Side: Contact Form */}
        <div className="lg:w-1/2 mb-12 lg:mb-0">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold mb-6 text-gray-800">
            Let&apos;s collaborate
          </h1>
          
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="text-sm font-medium text-gray-500">Name</label>
                <input
                  type="text"
                  id="name"
                  placeholder="Your name"
                  className="w-full mt-1 p-2 bg-transparent border-b border-gray-300 focus:outline-none focus:border-gray-500"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="text-sm font-medium text-gray-500">Email</label>
                <input
                  type="email"
                  id="email"
                  placeholder="Email address"
                  className="w-full mt-1 p-2 bg-transparent border-b border-gray-300 focus:outline-none focus:border-gray-500"
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="text-sm font-medium text-gray-500">Message</label>
              <textarea
                id="message"
                placeholder="Start typing here"
                rows={4}
                className="w-full mt-1 p-2 bg-transparent border-b border-gray-300 focus:outline-none focus:border-gray-500"
              ></textarea>
            </div>
            
            <button
              type="submit"
              className="mt-6 text-sm font-medium text-gray-800 flex items-center group"
            >
              Submit 
              <span className="ml-2 transform transition-transform duration-300 group-hover:translate-x-1">
                &rarr;
              </span>
            </button>
          </form>
        </div>

        {/* Right Side: "Let's collaborate" and Google Map */}
        <div className="lg:w-1/2">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Office location</h2>
          {/* Google Map Embedding */}
          <div className="mt-8 h-[400px] w-full rounded-lg overflow-hidden shadow-md">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62446.43599641052!2d8.419958187939304!3d11.981265334572083!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x11ae8064f549466f%3A0xb43b7d91cee1c7aa!2sGwale%2C%20Kano%2C%20Nigeria!5e0!3m2!1sen!2s!4v1758031807646!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              aria-label="Google Map of Kano, Nigeria"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;