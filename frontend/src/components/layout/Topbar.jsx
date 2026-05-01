import { useState } from "react";
import { FiSearch, FiBell, FiX } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { notifications } from "../../data/dashboardMock";

function Topbar() {
  const [openNotify, setOpenNotify] = useState(false);

  return (
    <header className="h-[64px] bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-30">
      <div className="flex items-center gap-5">
        <FiX className="text-xl text-slate-500" />

        <div className="w-[390px] h-10 bg-[#f1f5f9] rounded-2xl flex items-center px-4 gap-3">
          <FiSearch className="text-slate-400 text-lg" />
          <input
            placeholder="Tìm kiếm sách, thành viên hoặc giao dịch..."
            className="w-full bg-transparent outline-none text-sm text-slate-600 placeholder:text-slate-400"
          />
        </div>
      </div>

      <div className="flex items-center">
        <div className="relative">
          <button
            onClick={() => setOpenNotify(!openNotify)}
            className="w-11 h-11 rounded-xl bg-slate-50 hover:bg-slate-100 flex items-center justify-center relative"
          >
            <FiBell className="text-xl text-slate-600" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          <AnimatePresence>
            {openNotify && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                className="absolute right-0 top-[52px] w-[320px] bg-white rounded-[22px] shadow-[0_25px_60px_rgba(15,23,42,0.18)] border border-slate-100 overflow-hidden"
              >
                <div className="p-5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <h3 className="font-extrabold">Thông báo</h3>
                    <span className="text-[11px] px-2 py-1 rounded-full bg-red-100 text-red-600 font-bold">
                      3 mới
                    </span>
                  </div>

                  <button className="text-xs text-blue-600 font-bold">
                    Đã đọc hết
                  </button>
                </div>

                <div className="max-h-[330px] overflow-y-auto">
                  {notifications.map((item, index) => (
                    <div
                      key={index}
                      className="px-5 py-4 border-t border-slate-100 hover:bg-slate-50 flex gap-3"
                    >
                      <div className="flex-1">
                        <p className="text-sm font-extrabold text-slate-800 leading-5">
                          {item.title}
                        </p>
                        <p className="mt-2 text-[11px] font-bold text-slate-400">
                          {item.time}
                        </p>
                      </div>

                      {item.unread && (
                        <span className="w-2 h-2 rounded-full bg-blue-500 mt-2" />
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="h-9 w-px bg-slate-200 mx-5" />

        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-extrabold">Quản trị viên</p>
            <p className="text-xs font-bold text-slate-500 tracking-wider">
              THỦ THƯ
            </p>
          </div>

          <img
            src="https://api.dicebear.com/7.x/adventurer/svg?seed=admin"
            className="w-10 h-10 rounded-full bg-orange-100"
          />
        </div>
      </div>
    </header>
  );
}

export default Topbar;