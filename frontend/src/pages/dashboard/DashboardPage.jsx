import {
  FiChevronUp,
  FiChevronDown,
  FiUsers,
  FiBookOpen,
  FiAlertCircle,
} from "react-icons/fi";

import { HiOutlineBars3BottomLeft } from "react-icons/hi2";

import {
  dashboardStats,
  recentTransactions,
} from "../../data/dashboardMock";

function StatIcon({ type }) {
  if (type === "category") return <HiOutlineBars3BottomLeft />;
  if (type === "users") return <FiUsers />;
  if (type === "book") return <FiBookOpen />;

  return <FiAlertCircle />;
}

function MiniChart() {
  return (
    <div className="mt-6 h-[230px] relative">
      {[4, 3, 2, 1, 0].map((n) => (
        <div
          key={n}
          className="h-1/5 border-t border-dashed border-slate-100"
        >
          <span className="text-[11px] text-slate-400">{n}</span>
        </div>
      ))}

      <div className="absolute bottom-[24px] left-10 right-4 h-[2px] bg-blue-500 rounded-full" />

      <div className="absolute bottom-0 left-12 right-3 flex justify-between text-[11px] text-slate-400">
        {["Th1", "Th2", "Th3", "Th4", "Th5", "Th6", "Th7"].map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
    </div>
  );
}

function DashboardPage() {
  return (
    <section className="p-6">
      <div className="mb-8">
        <h2 className="text-[30px] font-black tracking-tight">
          HỆ THỐNG QUẢN LÝ THƯ VIỆN
        </h2>

        <p className="text-slate-500 mt-1">
          Chào mừng trở lại. Hôm nay có{" "}
          <span className="font-bold text-blue-600">2 đầu sách</span> đang được
          mượn.
        </p>
      </div>

      <div className="grid grid-cols-4 gap-6">
        {dashboardStats.map((item) => (
          <div
            key={item.title}
            className="bg-white rounded-[22px] border border-slate-200 p-6 shadow-sm hover:shadow-md transition"
          >
            <div className="flex items-start justify-between">
              <div
                className={`w-12 h-12 rounded-2xl ${item.color} text-white flex items-center justify-center text-2xl shadow-lg`}
              >
                <StatIcon type={item.icon} />
              </div>

              <div
                className={`flex items-center gap-1 text-sm font-extrabold ${
                  item.trend === "up"
                    ? "text-emerald-500"
                    : "text-red-500"
                }`}
              >
                {item.trend === "up" ? (
                  <FiChevronUp />
                ) : (
                  <FiChevronDown />
                )}

                {item.percent}
              </div>
            </div>

            <p className="mt-5 text-sm font-semibold text-slate-500">
              {item.title}
            </p>

            <h3 className="text-[32px] font-black mt-1">{item.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6 mt-8">
        <div className="bg-white rounded-[22px] border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black">HOẠT ĐỘNG LƯU THÔNG</h3>

            <span className="text-[11px] font-black text-slate-400 bg-slate-50 px-3 py-1 rounded-lg">
              7 THÁNG QUA
            </span>
          </div>

          <MiniChart />
        </div>

        <div className="bg-white rounded-[22px] border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black">TẦN SUẤT MƯỢN SÁCH</h3>

            <div className="flex items-center gap-2 text-[11px] font-bold text-slate-400">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              GIAO DỊCH
            </div>
          </div>

          <MiniChart />
        </div>
      </div>

      <div className="mt-8 bg-white rounded-[22px] border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 flex items-center justify-between">
          <h3 className="text-lg font-black">Giao dịch gần đây</h3>

          <button className="text-sm font-extrabold text-blue-600">
            Xem tất cả
          </button>
        </div>

        <table className="w-full text-left">
          <thead className="bg-slate-50 border-y border-slate-100">
            <tr>
              {["SÁCH", "THÀNH VIÊN", "LOẠI", "NGÀY", "TRẠNG THÁI"].map(
                (h) => (
                  <th
                    key={h}
                    className="px-6 py-4 text-xs font-black text-slate-500"
                  >
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>

          <tbody>
            {recentTransactions.map((row, index) => (
              <tr
                key={index}
                className="border-b border-slate-100 hover:bg-slate-50"
              >
                <td className="px-6 py-4 text-xs font-black tracking-wide">
                  {row.book}
                </td>

                <td className="px-6 py-4 text-xs font-bold text-slate-600">
                  {row.member}
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-lg text-[11px] font-black ${
                      row.type === "Trả sách"
                        ? "bg-emerald-100 text-emerald-600"
                        : "bg-blue-100 text-blue-600"
                    }`}
                  >
                    {row.type.toUpperCase()}
                  </span>
                </td>

                <td className="px-6 py-4 text-xs font-bold text-slate-500">
                  {row.date}
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`inline-flex items-center gap-2 text-[11px] font-black ${
                      row.status === "Quá hạn"
                        ? "text-red-500"
                        : "text-emerald-500"
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        row.status === "Quá hạn"
                          ? "bg-red-500"
                          : "bg-emerald-500"
                      }`}
                    />

                    {row.status.toUpperCase()}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default DashboardPage;