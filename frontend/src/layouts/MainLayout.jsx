import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";

function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#f6f8fc] text-[#0f172a]">
      <Sidebar />

      <main className="ml-[260px] min-h-screen">
        <Topbar />
        {children}
      </main>
    </div>
  );
}

export default MainLayout;