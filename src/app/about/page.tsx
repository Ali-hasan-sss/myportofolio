"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BASE_URL } from "../api";
import axios from "axios";
import Loader from "@/components/loader";
import { toast } from "sonner";
import { FaDownload, FaUser, FaBriefcase, FaGraduationCap, FaPhone, FaEnvelope, FaMapMarkerAlt, FaCalendarAlt, FaInfoCircle } from "react-icons/fa";
interface About {
  image: string;
  name: string;
  education: string;
  profession: string;
  phoneNo: string;
  email: string;
  adress: string;
  date_of_birth: string;
  description: string;
  cvPath: string;
}

export default function About() {
  const [aboutData, setAboutData] = useState<About | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingCV, setLoadingCV] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // جلب البيانات من API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true); // Start loading
        const response = await axios.get(`${BASE_URL}about`);
        setAboutData(response.data); // Assume there's only one record
        setError(null);
      } catch (err: unknown) {
        if (err instanceof Error) {
          console.error("Error fetching about data:", err.message);
          setError(err.message || "Failed to fetch data");
        } else {
          console.error("An unknown error occurred", err);
          setError("An unknown error occurred.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);
  const downloadCV = async () => {
    if (!aboutData || !aboutData.cvPath) {
      toast.error("CV URL is missing or invalid!");
      return;
    }

    const cvUrl = aboutData.cvPath;

    try {
      setLoadingCV(true);
      console.log("📥 Fetching CV from:", cvUrl);

      const response = await fetch(cvUrl);
      if (!response.ok) {
        throw new Error(
          `❌ Failed to fetch CV: ${response.status} ${response.statusText}`
        );
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Ali_Hasan_CV.pdf";

      document.body.appendChild(a);
      a.click();

      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);

      console.log("✅ CV Downloaded Successfully!");
      toast.success("CV downloaded successfully!", {
        position: "top-right",
        style: { backgroundColor: "#4CAF50", color: "#fff", fontSize: "16px" },
      });
    } catch (error) {
      console.error("❌ Error downloading CV:", error);
      toast.error("Failed to download CV.");
    } finally {
      setLoadingCV(false);
    }
  };

  return (
    <div className="relative w-full min-h-screen overflow-x-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 dark:from-blue-900/20 via-purple-50/50 dark:via-purple-900/20 to-pink-50/50 dark:to-pink-900/20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
      
      <div className="relative z-10">
        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center min-h-screen">
            <Loader />
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="flex justify-center items-center min-h-screen">
            <div className="text-center py-8">
              <p className="text-red-500 text-xl">Please check your network connection</p>
            </div>
          </div>
        )}

        {/* Data Display */}
        {!loading && !error && aboutData && (
          <section className="relative min-h-screen py-16 md:py-24 px-4 md:px-8">
            <div className="max-w-7xl mx-auto">
              {/* Header Section */}
              <motion.div
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12 md:mb-16"
              >
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                  About Me
                </h1>
                <p className="text-gray-600 dark:text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
                  Get to know more about me
                </p>
              </motion.div>

              {/* Main Content Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-start">
                {/* Profile Image Section */}
                <motion.div
                  initial={{ x: -100, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <div className="relative group">
                    {/* Glow Effect */}
                    <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-300" />
                    
                    {/* Image Container */}
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                      {aboutData.image && (
                        <motion.img
                          src={aboutData.image}
                          alt={aboutData.name}
                          className="w-full h-auto object-cover"
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 0.3 }}
                        />
                      )}
                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                    </div>
                  </div>

                  {/* Download CV Button */}
                  <motion.button
                    onClick={downloadCV}
                    disabled={loadingCV}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-6 w-full py-4 px-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-500 dark:via-purple-500 dark:to-pink-500 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/50 hover:shadow-xl hover:shadow-blue-500/50 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loadingCV ? (
                      <>
                        <span className="animate-spin border-2 border-t-transparent border-white rounded-full w-5 h-5"></span>
                        <span>Loading...</span>
                      </>
                    ) : (
                      <>
                        <FaDownload className="text-xl" />
                        <span>Download CV</span>
                      </>
                    )}
                  </motion.button>
                </motion.div>

                {/* Information Cards Section */}
                <motion.div
                  initial={{ x: 100, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className="space-y-6"
                >
                  {/* Name Card */}
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="bg-gradient-to-br from-gray-100/80 dark:from-gray-800/50 to-white/80 dark:to-gray-900/50 backdrop-blur-sm border border-gray-300 dark:border-gray-700/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <div className="flex items-center gap-4 mb-2">
                      <div className="p-3 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl">
                        <FaUser className="text-2xl text-blue-600 dark:text-blue-400" />
                      </div>
                      <h2 className="text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Name</h2>
                    </div>
                    <p className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                      {aboutData.name}
                    </p>
                  </motion.div>

                  {/* Profession Card */}
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="bg-gradient-to-br from-gray-100/80 dark:from-gray-800/50 to-white/80 dark:to-gray-900/50 backdrop-blur-sm border border-gray-300 dark:border-gray-700/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <div className="flex items-center gap-4 mb-2">
                      <div className="p-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl">
                        <FaBriefcase className="text-2xl text-purple-600 dark:text-purple-400" />
                      </div>
                      <h2 className="text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Profession</h2>
                    </div>
                    <p className="text-xl font-semibold text-gray-800 dark:text-gray-200">
                      {aboutData.profession}
                    </p>
                  </motion.div>

                  {/* Education Card */}
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="bg-gradient-to-br from-gray-100/80 dark:from-gray-800/50 to-white/80 dark:to-gray-900/50 backdrop-blur-sm border border-gray-300 dark:border-gray-700/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <div className="flex items-center gap-4 mb-2">
                      <div className="p-3 bg-gradient-to-r from-pink-500/20 to-blue-500/20 rounded-xl">
                        <FaGraduationCap className="text-2xl text-pink-600 dark:text-pink-400" />
                      </div>
                      <h2 className="text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Education</h2>
                    </div>
                    <p className="text-lg text-gray-800 dark:text-gray-200">
                      {aboutData.education}
                    </p>
                  </motion.div>

                  {/* Contact Information Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Phone Card */}
                    <motion.div
                      whileHover={{ y: -5 }}
                      className="bg-gradient-to-br from-gray-100/80 dark:from-gray-800/50 to-white/80 dark:to-gray-900/50 backdrop-blur-sm border border-gray-300 dark:border-gray-700/50 rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <FaPhone className="text-blue-600 dark:text-blue-400" />
                        <h3 className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">Phone</h3>
                      </div>
                      <p className="text-sm text-gray-800 dark:text-gray-200 break-all">{aboutData.phoneNo}</p>
                    </motion.div>

                    {/* Email Card */}
                    <motion.div
                      whileHover={{ y: -5 }}
                      className="bg-gradient-to-br from-gray-100/80 dark:from-gray-800/50 to-white/80 dark:to-gray-900/50 backdrop-blur-sm border border-gray-300 dark:border-gray-700/50 rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <FaEnvelope className="text-purple-600 dark:text-purple-400" />
                        <h3 className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">Email</h3>
                      </div>
                      <p className="text-sm text-gray-800 dark:text-gray-200 break-all">{aboutData.email}</p>
                    </motion.div>

                    {/* Address Card */}
                    {aboutData.adress && (
                      <motion.div
                        whileHover={{ y: -5 }}
                        className="bg-gradient-to-br from-gray-100/80 dark:from-gray-800/50 to-white/80 dark:to-gray-900/50 backdrop-blur-sm border border-gray-300 dark:border-gray-700/50 rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <FaMapMarkerAlt className="text-pink-600 dark:text-pink-400" />
                          <h3 className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">Address</h3>
                        </div>
                        <p className="text-sm text-gray-800 dark:text-gray-200">{aboutData.adress}</p>
                      </motion.div>
                    )}

                    {/* Date of Birth Card */}
                    {aboutData.date_of_birth && (
                      <motion.div
                        whileHover={{ y: -5 }}
                        className="bg-gradient-to-br from-gray-100/80 dark:from-gray-800/50 to-white/80 dark:to-gray-900/50 backdrop-blur-sm border border-gray-300 dark:border-gray-700/50 rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <FaCalendarAlt className="text-blue-600 dark:text-blue-400" />
                          <h3 className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">Date of Birth</h3>
                        </div>
                        <p className="text-sm text-gray-800 dark:text-gray-200">{aboutData.date_of_birth}</p>
                      </motion.div>
                    )}
                  </div>

                  {/* Description Card */}
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="bg-gradient-to-br from-gray-100/80 dark:from-gray-800/50 to-white/80 dark:to-gray-900/50 backdrop-blur-sm border border-gray-300 dark:border-gray-700/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-xl">
                        <FaInfoCircle className="text-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent" />
                      </div>
                      <h2 className="text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">About Me</h2>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
                      {aboutData.description}
                    </p>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
