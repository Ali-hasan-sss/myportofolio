"use client";
import axios from "axios";
import React, { useState } from "react";
import { BASE_URL } from "../api";
import BtnLoading from "@/components/btnLoading";
import SocialNedia from "@/components/socialMedia";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Mail, Send, MessageSquare } from "lucide-react";

const ContactForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isloding, setISloading] = useState(false);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // تأكد من وجود البيانات
    if (!name || !email || !message) {
      toast("Please fill in all fields", {
        style: {
          backgroundColor: "#e1b846",
          color: "#f8fafc",
          border: "1px solid #e1b846",
        },
      });
      return;
    }

    // إرسال البيانات إلى API
    try {
      setISloading(true);
      const response = await axios.post(`${BASE_URL}messag`, {
        name,
        email,
        message,
      });

      if (response.status === 200) {
        setName("");
        setEmail("");
        setMessage("");
        toast("Message sent successfully!", {
          style: {
            backgroundColor: "#05cc05",
            color: "#f8fafc",
            border: "1px solid #05cc05",
          },
        });
      } else {
        toast("An error occurred while sending the message", {
          style: {
            backgroundColor: "#f32815",
            color: "#f8fafc",
            border: "1px solid #f32815",
          },
        });
      }
    } catch (error) {
      console.error("Error sending message: ", error);
      toast("An error occurred while sending the message", {
        style: {
          backgroundColor: "#f32815",
          color: "#f8fafc",
          border: "1px solid #f32815",
        },
      });
    } finally {
      setISloading(false);
    }
  };

  return (
    <section className="relative w-full min-h-screen py-16 md:py-24 overflow-hidden overflow-x-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-900/10 via-purple-900/10 to-blue-900/10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(236,72,153,0.1),transparent_50%)]" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Mail className="w-8 h-8 md:w-10 md:h-10 text-pink-400" />
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              Get In Touch
            </h1>
            <MessageSquare className="w-8 h-8 md:w-10 md:h-10 text-purple-400" />
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            Let's work together on your next project
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <form
              onSubmit={handleSubmit}
              className="relative bg-gradient-to-br from-white/80 dark:from-gray-800/80 to-gray-50/80 dark:to-gray-900/80 backdrop-blur-sm border border-gray-300 dark:border-gray-700/50 rounded-2xl p-6 md:p-8 shadow-2xl"
            >
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/0 via-purple-500/0 to-blue-500/0 hover:from-pink-500/10 hover:via-purple-500/10 hover:to-blue-500/10 rounded-2xl transition-all duration-300" />
              
              <div className="relative z-10 space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 bg-white/80 dark:bg-gray-800/50 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:border-pink-500 dark:focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 transition-all duration-300"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-white/80 dark:bg-gray-800/50 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:border-purple-500 dark:focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Your Message
                  </label>
                  <textarea
                    placeholder="Tell me about your project..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={6}
                    className="w-full px-4 py-3 bg-white/80 dark:bg-gray-800/50 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 resize-none"
                  />
                </div>
                
                <motion.button
                  type="submit"
                  disabled={isloding}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-6 py-4 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:from-pink-600 hover:via-purple-600 hover:to-blue-600 text-white rounded-lg font-semibold transition-all duration-300 shadow-lg shadow-pink-500/30 hover:shadow-pink-500/50 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {!isloding ? (
                    <>
                      <Send className="w-5 h-5" />
                      Send Message
                    </>
                  ) : (
                    <BtnLoading />
                  )}
                </motion.button>
              </div>
            </form>
          </motion.div>

          {/* Social Media Section */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative bg-gradient-to-br from-white/80 dark:from-gray-800/80 to-gray-50/80 dark:to-gray-900/80 backdrop-blur-sm border border-gray-300 dark:border-gray-700/50 rounded-2xl p-6 md:p-8 shadow-2xl">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-purple-500/0 to-pink-500/0 hover:from-blue-500/10 hover:via-purple-500/10 hover:to-pink-500/10 rounded-2xl transition-all duration-300" />
              
              <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                  Connect With Me
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                  You can send a direct message or get in touch by clicking on one of the social media icons below.
                </p>
                <div className="flex justify-center">
                  <SocialNedia />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
