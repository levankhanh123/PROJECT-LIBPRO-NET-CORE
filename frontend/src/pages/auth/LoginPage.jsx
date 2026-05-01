import { useState } from "react";
import { FiMail, FiLock, FiEye, FiEyeOff, FiCheck } from "react-icons/fi";
import { motion } from "framer-motion";

function LoginPage({ setIsLoggedIn }) {
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);

  return (
    <div className="min-h-screen bg-[#f4f7fb] flex flex-col items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="w-full max-w-[448px]"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-3xl bg-[#1769ff] shadow-lg shadow-blue-500/30 flex items-center justify-center mb-5">
            <div className="flex items-end gap-[3px]">
              <span className="w-[3px] h-6 bg-white rounded-full"></span>
              <span className="w-[3px] h-5 bg-white rounded-full"></span>
              <span className="w-[3px] h-7 bg-white rounded-full"></span>
              <span className="w-[3px] h-4 bg-white rounded-full"></span>
            </div>
          </div>

          <h1 className="text-[30px] font-extrabold text-[#071026] tracking-tight">
            LibPro DB
          </h1>

          <p className="mt-2 text-[16px] text-[#71809b]">
            Hệ thống quản lý thư viện thông minh
          </p>
        </div>

        <div className="bg-white rounded-[24px] px-8 py-9 shadow-[0_18px_35px_rgba(15,23,42,0.12)] border border-[#e8edf5]">
          <form className="space-y-7" onSubmit={(e) => { e.preventDefault(); setIsLoggedIn(true); }}>
            <div>
              <label className="block text-[13px] font-bold tracking-wider text-[#60708c] mb-2 uppercase">
                Email quản trị
              </label>

              <div className="h-[47px] rounded-2xl border border-[#d9e2ef] bg-[#f8fafc] flex items-center px-4 gap-3 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100 transition">
                <FiMail className="text-[#8aa0bd] text-[18px]" />
                <input
                type="email"
                placeholder="Nhập email quản trị"
                className="w-full bg-transparent outline-none text-[15px] font-medium text-[#081225] placeholder:text-[#9aa8bc]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[13px] font-bold tracking-wider text-[#60708c] mb-2 uppercase">
                Mật khẩu
              </label>

              <div className="h-[47px] rounded-2xl border border-[#d9e2ef] bg-[#f8fafc] flex items-center px-4 gap-3 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100 transition">
                <FiLock className="text-[#8aa0bd] text-[18px]" />

                <input
                type={showPassword ? "text" : "password"}
                placeholder="Nhập mật khẩu"
                className="w-full bg-transparent outline-none text-[15px] font-medium text-[#081225] placeholder:text-[#9aa8bc]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-[#8aa0bd] hover:text-blue-600 transition"
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setRemember(!remember)}
                className="flex items-center gap-2"
              >
                <span
                  className={`w-4 h-4 rounded-[4px] flex items-center justify-center ${
                    remember ? "bg-[#2f8d9a]" : "bg-white border border-slate-300"
                  }`}
                >
                  {remember && <FiCheck className="text-white text-[13px]" />}
                </span>
                <span className="text-[13px] font-bold text-[#60708c]">
                  Ghi nhớ
                </span>
              </button>

              <button
                type="button"
                className="text-[13px] font-extrabold text-[#1769ff] hover:underline"
              >
                Quên mật khẩu?
              </button>
            </div>

            <button
              type="submit"
              className="w-full h-[52px] rounded-[15px] bg-[#0d162d] text-white text-[16px] font-extrabold shadow-[0_12px_22px_rgba(13,22,45,0.22)] hover:bg-[#111d3a] active:scale-[0.99] transition"
            >
              Đăng nhập hệ thống
            </button>
          </form>
        </div>

        <p className="text-center mt-9 text-[14px] text-[#8291ac]">
          © 2024 LibPro Management System. v2.4.0
        </p>
      </motion.div>
    </div>
  );
}

export default LoginPage;