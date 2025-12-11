

import React from "react";
import { motion } from "framer-motion";
import { User, Mail, Phone, Lock } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../features/auth/authSlice";

const Register: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Form State
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [contact, setContact] = React.useState("");
  const [password, setPassword] = React.useState("");

  // Backend Errors State
  const [backendErrors, setBackendErrors] = React.useState<{
    [key: string]: string;
  }>({});

  // Redux State
  const { loading } = useSelector((state: any) => state.auth);

  // Submit
  const handleRegister = async () => {
    setBackendErrors({});

    const res: any = await dispatch(
      registerUser({ name, email, contact, password }) as any
    );

    if (res.meta.requestStatus === "fulfilled") {
      navigate("/");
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

  const inputClass =
    "bg-transparent outline-none text-white ml-2 w-full placeholder-white/70";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-700 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md bg-white/20 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/30"
      >
        <h2 className="text-3xl font-bold text-white text-center mb-6">
          Create Account 🚀
        </h2>

        <div className="space-y-5">
          {/* Name */}
          <div>
            <label className="text-white font-medium">Full Name</label>
            <div className="flex items-center mt-1 bg-white/30 backdrop-blur-xl rounded-xl px-3 py-2">
              <User className="text-white w-5 h-5" />
              <input
                type="text"
                placeholder="Enter your name"
                className={inputClass}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            {backendErrors.name && (
              <p className="text-red-500 text-sm mt-1">{backendErrors.name}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="text-white font-medium">Email</label>
            <div className="flex items-center mt-1 bg-white/30 backdrop-blur-xl rounded-xl px-3 py-2">
              <Mail className="text-white w-5 h-5" />
              <input
                type="email"
                placeholder="Enter your email"
                className={inputClass}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            {backendErrors.email && (
              <p className="text-red-500 text-sm mt-1">{backendErrors.email}</p>
            )}
          </div>

          {/* Contact */}
          <div>
            <label className="text-white font-medium">Contact</label>
            <div className="flex items-center mt-1 bg-white/30 backdrop-blur-xl rounded-xl px-3 py-2">
              <Phone className="text-white w-5 h-5" />
              <input
                type="text"
                placeholder="Enter contact number"
                className={inputClass}
                value={contact}
                onChange={(e) => setContact(e.target.value)}
              />
            </div>
            {backendErrors.contact && (
              <p className="text-red-500 text-sm mt-1">
                {backendErrors.contact}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="text-white font-medium">Password</label>
            <div className="flex items-center mt-1 bg-white/30 backdrop-blur-xl rounded-xl px-3 py-2">
              <Lock className="text-white w-5 h-5" />
              <input
                type="password"
                placeholder="Create a password"
                className={inputClass}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {backendErrors.password && (
              <p className="text-red-500 text-sm mt-1">
                {backendErrors.password}
              </p>
            )}
          </div>

          {/* Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={loading}
            onClick={handleRegister}
            className="w-full bg-white text-purple-700 font-semibold py-3 rounded-xl shadow-lg mt-4 disabled:opacity-50"
          >
            {loading ? "Registering..." : "Register"}
          </motion.button>

          <p className="text-center text-white mt-4">
            Already have an account?{" "}
            <span className="font-semibold underline cursor-pointer">
              <Link to="/">Login</Link>
            </span>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;
