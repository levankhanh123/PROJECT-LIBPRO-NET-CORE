import {
  FiGrid,
  FiRefreshCcw,
  FiUsers,
  FiCreditCard,
  FiSettings,
  FiLogOut,
} from "react-icons/fi";
import { HiOutlineBars3BottomLeft } from "react-icons/hi2";

const menuItems = [
  { label: "Tổng quan", icon: FiGrid, active: true },
  { label: "Kho sách", icon: HiOutlineBars3BottomLeft },
  { label: "Lưu thông", icon: FiRefreshCcw },
  { label: "Thành viên", icon: FiUsers },
  { label: "Tài chính", icon: FiCreditCard },
];

function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-[260px] bg-[#0f172a] text-white z-40">
      <div className="h-[76px] flex items-center px-6 gap-3">
        <div className="w-9 h-9 rounded-xl bg-[#246BFE] flex items-center justify-center shadow-lg shadow-blue-500/30">
          <HiOutlineBars3BottomLeft className="text-xl" />
        </div>
        <h1 className="font-extrabold text-xl">LibPro DB</h1>
      </div>

      <nav className="px-3 mt-6 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.label}
              className={`w-full h-14 rounded-2xl flex items-center gap-4 px-4 text-[15px] font-bold transition ${
                item.active
                  ? "bg-[#246BFE] text-white shadow-lg shadow-blue-600/25"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon className="text-xl" />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 p-4 space-y-2">
        <button className="w-full h-12 rounded-xl flex items-center gap-4 px-4 text-slate-400 hover:text-white hover:bg-white/5">
          <FiSettings className="text-xl" />
          <span className="font-semibold">Cài đặt</span>
        </button>

        <button className="w-full h-12 rounded-xl flex items-center gap-4 px-4 text-slate-400 hover:text-white hover:bg-white/5">
          <FiLogOut className="text-xl" />
          <span className="font-semibold">Đăng xuất</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;