import { Routes, Route, Navigate, Outlet, useLocation } from "react-router-dom";

// 🔐 Pages
import LoginPage from "./auth/Login";

// 👨‍💼 Admin Pages
import Dashboard from "./pages/Dashboard";
import UsersPage from "./pages/UserPage";
import ItemsPage from "./pages/Itemmasterpage";
// import SubscriptionsPage from "./pages/SubscriptionsPage";
import ApiTokensPage from "./pages/ApiTokensPage";
import Sidebar from "./components/common/Sidebar";

// 👤 User Pages
import PremiumSubscriptions from "./pages/user/Dashboardpage";
import UserSubscriptionsPage from "./pages/user/Subscriptionpage";
import SignupPage from "./auth/Signup";
import ForgotPassword from "./auth/Forgot";
import ProfilePage from "./pages/Profilepage";
import Planpage from "./pages/Addplantabel";
import UserPlansPage from "./pages/user/UserSubscriptionsPage";
import CartPage from "./pages/user/Cartpage";
import AdminMeetings from "./pages/AdminMeetings";
import AdminVideos from "./pages/AdminVideos";
import TransactionsPage from "./pages/TransactionsPage";
import InquiriesPage from "./pages/InquiriesPage";
import BlogsPage from "./pages/BlogsPage";
import ToolsAdminPage from "./pages/Toolspage";
import PurchasedToolsPage from "./pages/PurchasedToolsPage";
import PlanSubscriptionReportPage from "./pages/PlanSubscriptionReportPage";
import ToolPurchaseReportPage from "./pages/ToolPurchaseReportPage";


// =========================
// 🔐 ADMIN LAYOUT
// =========================
const AdminLayout = () => {
  const isAuth = localStorage.getItem("isAuth") === "true";
  const role = localStorage.getItem("role");
  const location = useLocation();

  if (!isAuth) return <Navigate to="/login" replace />;

  if (role !== "admin") {
    // 🔥 prevent loop
    if (location.pathname !== "/user-dashboard") {
      return <Navigate to="/user-dashboard" replace />;
    }
  }

  return (
    <div className="flex h-screen overflow-hidden bg-gradient-to-br from-orange-50 via-white to-[#e6f0f6]">
      <Sidebar />
      <main className="flex-1 flex flex-col overflow-hidden">
        <Outlet />
      </main>
    </div>
  );
};


// =========================
// 👤 USER LAYOUT
// =========================
const UserLayout = () => {
  const isAuth = localStorage.getItem("isAuth") === "true";
  const role = localStorage.getItem("role");
  const location = useLocation();

  if (!isAuth) return <Navigate to="/login" replace />;

  if (role !== "user") {
    // 🔥 prevent loop
    if (location.pathname !== "/dashboard") {
      return <Navigate to="/dashboard" replace />;
    }
  }

  return (
    <div className="flex h-screen bg-gradient-to-br from-orange-50 via-white to-[#e6f0f6]">
      <Sidebar />
      <main className="flex-1 overflow-auto p-6">
        <Outlet />
      </main>
    </div>
  );
};


// =========================
// 🚀 APP ROUTES
// =========================
export default function App() {
  return (
    <Routes>

      {/* Default */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Public */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* ================= ADMIN ================= */}
      <Route element={<AdminLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/users" element={<UsersPage />} />
        <Route path="/items" element={<ItemsPage />} />
        <Route path="/tools" element={<ToolsAdminPage />} />
        <Route path="/purchased-tools" element={<PurchasedToolsPage />} />
        <Route path="/tokens" element={<ApiTokensPage />} />
        <Route path="/plans" element={<Planpage />} />
        <Route path="/meetings" element={<AdminMeetings />} />
        <Route path="/videos" element={<AdminVideos />} />

        <Route path="/admin/profile" element={<ProfilePage />} />
        <Route path="/transactions" element={<TransactionsPage />} />
        <Route path="/inquiries" element={<InquiriesPage />} />
        <Route path="/blogs" element={<BlogsPage />} />
        <Route
          path="/reports/tools"
          element={<ToolPurchaseReportPage />}
        />

        {/* PLANS REPORT */}
        <Route
          path="/reports/plans"
          element={<PlanSubscriptionReportPage />}
        />
      </Route>

      {/* ================= USER ================= */}
      <Route element={<UserLayout />}>
        <Route path="/user-dashboard" element={<PremiumSubscriptions />} />
        <Route path="/user-subscriptions" element={<UserSubscriptionsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/myplans" element={<UserPlansPage />} />
        <Route path="/user-transactions" element={<TransactionsPage />} />


      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/login" replace />} />

    </Routes>
  );
}