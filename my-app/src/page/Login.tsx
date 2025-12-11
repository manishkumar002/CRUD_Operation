


import React from "react";
import { motion } from "framer-motion";
import { Mail, Lock } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../features/auth/authSlice";

const Login: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const { loading, error } = useSelector((state: any) => state.auth);

  const [backendErrors, setBackendErrors] = React.useState<{
    [key: string]: string;
  }>({});
  const handleLogin = async () => {
    setBackendErrors({});
    const res: any = await dispatch(loginUser({ email, password }) as any);

    console.log("TOKEN =", res?.payload?.data);

    if (res.meta.requestStatus === "fulfilled") {
      navigate("/content");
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
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md bg-white/20 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/30"
      >
        <h2 className="text-3xl font-bold text-white text-center mb-6">
          Welcome Back 👋
        </h2>

        <div className="space-y-5">
          {/* Email */}
          <div>
            <label className="text-white font-medium">Email</label>
            <div className="flex items-center mt-1 bg-white/30 backdrop-blur-xl rounded-xl px-3 py-2">
              <Mail className="text-white w-5 h-5" />
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-transparent outline-none text-white ml-2 w-full placeholder-white/70"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            {backendErrors.email && (
              <p className="text-red-500 text-sm mt-1">{backendErrors.email}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="text-white font-medium">Password</label>
            <div className="flex items-center mt-1 bg-white/30 backdrop-blur-xl rounded-xl px-3 py-2">
              <Lock className="text-white w-5 h-5" />
              <input
                type="password"
                placeholder="Enter your password"
                className="bg-transparent outline-none text-white ml-2 w-full placeholder-white/70"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {backendErrors.password && (
              <p className="text-red-500 text-sm mt-1">{backendErrors.password}</p>
            )}
          </div>

          {/* Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-white text-indigo-700 font-semibold py-3 rounded-xl shadow-lg mt-4 disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </motion.button>
          <p className="text-center text-white mt-4">
            Don't have an account?{" "}
            <span className="font-semibold underline cursor-pointer">
              <Link to="/register">Sign Up</Link>
            </span>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
