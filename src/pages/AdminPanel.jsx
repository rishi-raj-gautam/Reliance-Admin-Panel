import React, { useState, useRef, useEffect } from "react";
import {
  Bell,
  User,
  Package,
  CheckSquare,
  X,
  Search,
  Eye,
  ChevronLeft,
  ChevronRight,
  Menu,
} from "lucide-react";
import DataTable from "./DataTable";
import DashboardStats from "./DashboardStats";
import NotificationsDropdown from "./NotificationsDropdown";
import ThemeToggle from "../components/ThemeToggle";
import { useTheme } from "../context/ThemeContext";
import logoLight from "../assets/REA.png";
import logoDark from "../assets/RELIANCWHIE.png";
import BookingCharts from "../components/BookingCharts";

// Main Admin Panel Component
const AdminPanel = () => {
  const [bookings, setBookings] = useState([]);
  const [quotations, setQuotations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Function to fetch data
  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("https://relaince-admin.onrender.com/api/data");
      if (!res.ok) throw new Error("Failed to fetch data");
      const data = await res.json();
      setBookings(data.bookings);
      setQuotations(data.quotations);
    } catch (err) {
      console.error("Error fetching data:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  console.log(bookings, quotations);

  const confirmBookings = bookings.filter(
    (booking) => booking.paymentStatus === "Success"
  );
  const failedBookings = bookings.filter(
    (booking) => booking.paymentStatus === "Failed"
  );

  // Sort bookings by createdAt date
  const sortedBookings = [...bookings].sort(
    (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
  );

  // Function to process bookings data for charts
  const processChartData = () => {
    // Group by day (last 7 days)
    const dailyMap = new Map();
    const weeklyMap = new Map();
    const monthlyMap = new Map();

    sortedBookings.forEach((booking) => {
      const date = new Date(booking.createdAt);
      const dayName = date.toLocaleDateString("en-US", { weekday: "short" });
      const weekNum = Math.floor((date.getDate() - 1) / 7 + 1);
      const monthName = date.toLocaleDateString("en-US", { month: "short" });

      // Daily count
      dailyMap.set(dayName, (dailyMap.get(dayName) || 0) + 1);

      // Weekly count
      const weekKey = `Week ${weekNum}`;
      weeklyMap.set(weekKey, (weeklyMap.get(weekKey) || 0) + 1);

      // Monthly count
      monthlyMap.set(monthName, (monthlyMap.get(monthName) || 0) + 1);
    });

    const dailyData = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
      (day) => ({
        day,
        bookings: dailyMap.get(day) || 0,
      })
    );

    const weeklyData = Array.from(weeklyMap.entries()).map(([week, count]) => ({
      week,
      bookings: count,
    }));

    const monthlyData = Array.from(monthlyMap.entries()).map(
      ([month, count]) => ({
        month,
        bookings: count,
      })
    );

    return { dailyData, weeklyData, monthlyData };
  };

  const chartData = processChartData();

  const [currentPage, setCurrentPage] = useState("dashboard");
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const notificationTimeoutRef = useRef(null);
  const { isDarkMode } = useTheme();

  const handleNotificationMouseEnter = () => {
    if (notificationTimeoutRef.current) {
      clearTimeout(notificationTimeoutRef.current);
    }
    setNotificationsOpen(true);
  };

  const handleNotificationMouseLeave = () => {
    notificationTimeoutRef.current = setTimeout(() => {
      setNotificationsOpen(false);
    }, 300); // 300ms delay before closing
  };

  const bookingColumns = [
    { key: "bookingRef", label: "Booking Ref" },
    { key: "username", label: "Customer" },
    { key: "route", label: "Route" },
    { key: "vanType", label: "Van Type" },
    { key: "pickupDate", label: "Pickup Date" },
    { key: "price", label: "Price" },
    { key: "paymentStatus", label: "Status" },
    { key: "actions", label: "Actions" },
  ];

  const quotationColumns = [
    { key: "quotationRef", label: "Quotation Ref" },
    { key: "username", label: "Customer" },
    { key: "route", label: "Route" },
    { key: "vanType", label: "Van Type" },
    { key: "pickupDate", label: "Pickup Date" },
    { key: "price", label: "Price" },
    { key: "paymentStatus", label: "Status" },
    { key: "actions", label: "Actions" },
  ];

  const sidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: Package },
    { id: "bookings", label: "Bookings", icon: CheckSquare },
    { id: "quotations", label: "Quotations", icon: User },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
              >
                <Menu className="h-6 w-6" />
              </button>
              <div className="flex items-center space-x-3">
                <img
                  src={isDarkMode ? logoDark : logoLight}
                  alt="Reliance Move Logo"
                  className="h-8 w-auto"
                />
                <h1 className="text-xl font-semibold text-gray-900 font-poppins">
                  Reliance Move
                </h1>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <ThemeToggle />
              <div
                className="relative"
                onMouseEnter={handleNotificationMouseEnter}
                onMouseLeave={handleNotificationMouseLeave}
              >
                <button className="p-2 rounded-full text-gray-400 hover:text-gray-500 hover:bg-gray-100 relative">
                  <Bell className="h-6 w-6" />
                  <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 rounded-full flex items-center justify-center text-xs text-white">
                    2
                  </span>
                </button>
                <NotificationsDropdown
                  isOpen={notificationsOpen}
                  onClose={() => setNotificationsOpen(false)}
                  onMouseEnter={handleNotificationMouseEnter}
                  onMouseLeave={handleNotificationMouseLeave}
                />
              </div>

              <div className="h-8 w-8 bg-gray-300 rounded-full flex items-center justify-center">
                <User className="h-5 w-5 text-gray-600" />
              </div>
              <h2 className="">Admin</h2>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`${
            sidebarOpen ? "block" : "hidden"
          } lg:block w-64 bg-white shadow-sm min-h-screen`}
        >
          <nav className="mt-8">
            <div className="px-4 space-y-2">
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentPage(item.id);
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center px-4 py-2 text-sm font-medium rounded-md font-roboto ${
                      currentPage === item.id
                        ? "bg-blue-50 text-blue-700 border-r-2 border-blue-700"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    }`}
                  >
                    <Icon className="mr-3 h-5 w-5" />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {currentPage === "dashboard" && (
            <div>
              <DashboardStats
                bookingDataLength={confirmBookings.length}
                quoteDataLength={quotations.length}
                failedDataLength={failedBookings.length}
              />

              <BookingCharts
                dailyData={chartData.dailyData}
                weeklyData={chartData.weeklyData}
                monthlyData={chartData.monthlyData}
              />
              <div className="grid grid-cols-1 gap-6">
                <DataTable
                  data={bookings}
                  columns={bookingColumns}
                  title="Recent Bookings"
                  searchPlaceholder="Search bookings..."
                  loading={loading}
                  error={error}
                  onDataUpdate={fetchData}
                />
                <DataTable
                  data={quotations}
                  columns={quotationColumns}
                  title="Recent Quotations"
                  searchPlaceholder="Search quotations..."
                  loading={loading}
                  error={error}
                  onDataUpdate={fetchData}
                />
              </div>
            </div>
          )}

          {currentPage === "bookings" && (
            <div className="grid grid-cols-1 gap-6">
              <DataTable
                data={bookings}
                columns={bookingColumns}
                title="Bookings"
                searchPlaceholder="Search bookings..."
                loading={loading}
                error={error}
                onDataUpdate={fetchData}
              />
            </div>
          )}

          {currentPage === "quotations" && (
            <div className="grid grid-cols-1 gap-6">
              <DataTable
                data={quotations}
                columns={quotationColumns}
                title="Quotations"
                searchPlaceholder="Search quotations..."
                loading={loading}
                error={error}
                onDataUpdate={fetchData}
              />
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminPanel;