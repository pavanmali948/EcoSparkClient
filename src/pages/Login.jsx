import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Key, Eye, EyeOff, Fuel, ShieldCheck, ChevronRight } from "lucide-react";
import ROLE_CONFIG from "../utils/ROLE_CONFIG";
import themeClasses from "../utils/themeClasses";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  // Role passed from Register.jsx
  const passedRole = location.state?.role;

  const [currentRole, setCurrentRole] = useState(
    passedRole && ROLE_CONFIG[passedRole]
      ? passedRole
      : "user"
  );

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const activeConfig = ROLE_CONFIG[currentRole];
  const theme = themeClasses[activeConfig.color];

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!identifier || !password) {
      setError("Please fill in all credentials.");
      return;
    }

    const userData = {
      role: currentRole,
      identifier,
      name: identifier,
      timestamp: new Date().toLocaleTimeString()
    };
    localStorage.setItem("user", JSON.stringify(userData));

    const roleHomeMap = {
      user: "/user/home",
      worker: "/worker/home",
      pump_admin: "/admin/home",
      super_admin: "/super-admin/home"
    };

    navigate(roleHomeMap[currentRole] || "/user/home");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="flex flex-col lg:flex-row w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden min-h-[650px]">

        {/* Left Panel */}
        <div className={`hidden lg:flex flex-col justify-between w-2/5 p-12 bg-linear-to-br ${theme.gradient} text-white`}>
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Fuel size={26} />
              <h1 className="text-2xl font-bold">EcoSpark</h1>
            </div>

            <h2 className="text-4xl font-bold mb-4">Portal for {activeConfig.name}s</h2>
            <p className="opacity-90">{activeConfig.description}</p>
          </div>
        </div>

        {/* Right Panel */}
        <div className="w-full lg:w-3/5 p-8 md:p-12">

          {/* Role Selector */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-6">
            {Object.keys(ROLE_CONFIG).map((key) => {
              const cfg = ROLE_CONFIG[key];
              const isActive = currentRole === key;
              const Icon = cfg.icon;

              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCurrentRole(key)}
                  className={`p-3 rounded-xl border flex flex-col items-center
                    ${isActive
                      ? `${themeClasses[cfg.color].bg} text-white shadow-md`
                      : "bg-white border-gray-200 text-gray-500 hover:bg-gray-50"}
                  `}
                >
                  <Icon size={20} />
                  <span className="text-xs">{cfg.name}</span>
                </button>
              );
            })}
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-5">

            <div>
              <label className="block text-sm text-gray-700">{activeConfig.inputLabel}</label>
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                className={`w-full mt-1 p-3 rounded-lg border border-gray-300 focus:ring-2 ${theme.ring}`}
                placeholder={activeConfig.inputPlaceholder}
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full p-3 rounded-lg border border-gray-300 focus:ring-2 ${theme.ring}`}
                  placeholder="••••••••"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-gray-400"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg flex gap-2">
                <ShieldCheck size={16} /> {error}
              </div>
            )}

            <button
              type="submit"
              className={`w-full py-3 rounded-lg text-white font-semibold flex justify-center gap-2 ${theme.bg} ${theme.hover}`}
            >
              Login <ChevronRight size={20} />
            </button>

            {activeConfig.canRegister && (
              <p className="text-center text-sm mt-2">
                Don't have an account?{" "}
                <button
                  type="button"
                  onClick={() => navigate("/register", { state: { role: currentRole } })}
                  className={`font-bold ${theme.text} hover:underline`}
                >
                  Register Now
                </button>
              </p>
            )}
          </form>

        </div>
      </div>
    </div>
  );
}
