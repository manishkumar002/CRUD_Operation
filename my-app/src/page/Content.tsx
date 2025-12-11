import React, { useState } from "react";
import { motion } from "framer-motion";
import Demo from "../components/demo";
import { useDispatch, useSelector } from "react-redux";
import { createContent } from "../features/content/contentSlice";

const Content: React.FC = () => {
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    fname: "",
    email: "",
    contact: "",
    location: "",
  });

  const [img, setImg] = useState<File | null>(null);
  const [backendErrors, setBackendErrors] = useState<any>({});

  const { loading } = useSelector((state: any) => state.content);

  // ------------------- HANDLE INPUT -------------------
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ------------------- SUBMIT FORM -------------------
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBackendErrors({});

    const data = new FormData();
    data.append("fname", formData.fname);
    data.append("email", formData.email);
    data.append("contact", formData.contact);
    data.append("location", formData.location);
    if (img) data.append("img", img);

    const res: any = await dispatch(createContent(data));

    if (res.meta.requestStatus === "fulfilled") {
      setFormData({
        fname: "",
        email: "",
        contact: "",
        location: "",
      });
      setImg(null);
    }

    if (res.meta.requestStatus === "rejected") {
      if (res.payload?.errors) {
        const errorsObj: any = {};
        res.payload.errors.forEach((err: any) => {
          errorsObj[err.path] = err.msg;
        });
        setBackendErrors(errorsObj);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-700 p-4">

      <div className="max-w-7xl w-full flex flex-col sm:flex-row items-center gap-10 sm:gap-16">

        {/* ---------------- LEFT SIDE ---------------- */}
        <motion.div
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="hidden lg:block w-full sm:w-7/12"
        >
          <Demo />
        </motion.div>

        {/* ---------------- RIGHT SIDE FORM ---------------- */}
        <motion.div
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full sm:w-5/12 bg-white/20 backdrop-blur-xl border border-white/30 shadow-2xl rounded-2xl p-6 sm:p-8"
        >
          <h2 className="text-center text-3xl font-bold text-white mb-6">
            Add Service
          </h2>

          <form className="space-y-4" onSubmit={handleSubmit}>

            {/* NAME */}
            <div>
              <label className="text-white font-semibold mb-1 block">Title</label>
              <input
                name="fname"
                type="text"
                value={formData.fname}
                onChange={handleChange}
                className="w-full bg-white/20 border border-white/30 text-white rounded-lg px-4 py-2 placeholder-white/60 focus:ring-2 focus:ring-white outline-none"
                placeholder="Enter title"
              />
              {backendErrors.fname && (
                <p className="text-red-200 text-sm mt-1">{backendErrors.fname}</p>
              )}
            </div>

            {/* EMAIL */}
            <div>
              <label className="text-white font-semibold mb-1 block">Email</label>
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-white/20 border border-white/30 text-white rounded-lg px-4 py-2 placeholder-white/60 focus:ring-2 focus:ring-white outline-none"
                placeholder="Enter email"
              />
              {backendErrors.email && (
                <p className="text-red-200 text-sm mt-1">{backendErrors.email}</p>
              )}
            </div>

            {/* CONTACT */}
            <div>
              <label className="text-white font-semibold mb-1 block">Contact</label>
              <input
                name="contact"
                type="tel"
                value={formData.contact}
                onChange={handleChange}
                className="w-full bg-white/20 border border-white/30 text-white rounded-lg px-4 py-2 placeholder-white/60 focus:ring-2 focus:ring-white outline-none"
                placeholder="Enter contact number"
              />
              {backendErrors.contact && (
                <p className="text-red-200 text-sm mt-1">{backendErrors.contact}</p>
              )}
            </div>

            {/* CONTENT */}
            <div>
              <label className="text-white font-semibold mb-1 block">Content</label>
              <textarea
                name="location"
                rows={4}
                value={formData.location}
                onChange={handleChange}
                className="w-full bg-white/20 border border-white/30 text-white rounded-lg px-4 py-2 placeholder-white/60 focus:ring-2 focus:ring-white outline-none resize-none"
                placeholder="Enter content"
              ></textarea>
              {backendErrors.location && (
                <p className="text-red-200 text-sm mt-1">{backendErrors.location}</p>
              )}
            </div>

            {/* IMAGE */}
            <div>
              <label className="text-white font-semibold mb-1 block">Image</label>
              <input
                type="file"
                onChange={(e) => setImg(e.target.files?.[0] || null)}
                className="w-full bg-white/20 border border-white/30 text-white rounded-lg px-4 py-2 focus:ring-2 focus:ring-white outline-none"
              />
              {backendErrors.img && (
                <p className="text-red-200 text-sm mt-1">{backendErrors.img}</p>
              )}
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-white text-purple-700 font-semibold py-2 rounded-xl shadow-lg mt-4 disabled:opacity-50"
            >
              {loading ? "Submitting..." : "Submit"}
            </button>

          </form>
        </motion.div>
      </div>

    </div>
  );
};

export default Content;
