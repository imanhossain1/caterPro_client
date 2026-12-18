"use client";

import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    // API লাগবে: পরে Contact Message Backend-এ পাঠাব।
    console.log("Contact Message:", formData);

    alert("Thank you! Your message has been received.");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  }

  return (
    <div className="bg-[#fffdf7]">

      {/* Hero Section */}
      <section className="text-center px-6 py-16">
        <p className="text-orange-500 font-semibold">CONTACT US</p>

        <h1 className="text-4xl font-bold text-[#12372a] mt-3">
          Get In Touch With Us
        </h1>

        <p className="text-gray-600 mt-4 max-w-xl mx-auto">
          Have a question or planning an event? Contact our team.
          We are happy to help you.
        </p>
      </section>

      {/* Contact Information and Form */}
      <section className="px-6 pb-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">

          {/* Contact Information */}
          <div className="bg-[#12372a] text-white p-8 md:p-10 rounded-2xl">

            <h2 className="text-2xl font-bold">
              Contact Information
            </h2>

            <p className="text-gray-200 mt-3">
              Reach out to us for any catering-related questions.
            </p>

            <div className="mt-10 space-y-8">

              <div>
                <h3 className="font-semibold text-orange-400">
                  Phone Number
                </h3>
                <p className="mt-2">+880 1700-000000</p>
              </div>

              <div>
                <h3 className="font-semibold text-orange-400">
                  Email Address
                </h3>
                <p className="mt-2">support@caterpro.com</p>
              </div>

              <div>
                <h3 className="font-semibold text-orange-400">
                  Office Address
                </h3>
                <p className="mt-2">
                  Dhaka, Bangladesh
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-orange-400">
                  Working Hours
                </h3>
                <p className="mt-2">
                  Saturday - Thursday
                </p>
                <p>9:00 AM - 6:00 PM</p>
              </div>

            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm">

            <h2 className="text-2xl font-bold text-[#12372a]">
              Send Us a Message
            </h2>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">

              <div>
                <label className="block mb-2 font-medium">
                  Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter subject"
                  required
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Your Message
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  rows="5"
                  required
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-orange-500 text-white font-semibold py-3 rounded-lg hover:bg-[#12372a] transition"
              >
                Send Message
              </button>

            </form>
          </div>

        </div>
      </section>

    </div>
  );
}