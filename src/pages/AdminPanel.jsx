import React, { useState, useRef } from 'react';
import { Bell, User, Package, CheckSquare, X, Search, Eye, ChevronLeft, ChevronRight, Menu } from 'lucide-react';
import DataTable from './DataTable';
import DashboardStats from './DashboardStats';
import NotificationsDropdown from './NotificationsDropdown';
import ThemeToggle from '../components/ThemeToggle';
import { useTheme } from '../context/ThemeContext';
import logoLight from '../assets/REA.png';
import logoDark from '../assets/RELIANCWHIE.png';

// Mock data
const mockBookings = [
    {
        ref: 'B12349',
        customer: 'hwilliams@farmer-bell.com',
        route: 'Reading to Birmingham',
        vanType: 'Large',
        pickupDate: 'Nov 21, 1993',
        price: '$520.00',
        status: 'Failed'
    },
    {
        ref: 'B12362',
        customer: 'scollins@williams.net',
        route: 'Manchester to Newcastle',
        vanType: 'Small',
        pickupDate: 'Feb 2, 2025',
        price: '$200.00',
        status: 'Paid'
    },
    {
        ref: 'B12365',
        customer: 'robinsonfrances@blackburn.com',
        route: 'London to Belfast',
        vanType: 'Small',
        pickupDate: 'Mar 9, 2025',
        price: '$100.00',
        status: 'Failed'
    },
    {
        ref: 'B12360',
        customer: 'sparsons@evans.org',
        route: 'Sheffield to Edinburgh',
        vanType: 'Small',
        pickupDate: 'Apr 17, 1983',
        price: '$200.00',
        status: 'Paid'
    },
    {
        ref: 'B12363',
        customer: 'lorrainewatkins@outlook.com',
        route: 'Southampton to Glasgow',
        vanType: 'Small',
        pickupDate: 'Mar 2, 2025',
        price: '$300.00',
        status: 'Paid'
    }
];

const mockQuotations = [
    {
        ref: 'Q12361',
        customer: 'scollins@williams.net',
        route: 'Birmingham to Nottingham',
        vanType: 'Small',
        pickupDate: 'Oct 29, 1986',
        price: '$200.00',
        status: 'Not booked'
    },
    {
        ref: 'Q12362',
        customer: 'lorrainewatkins@outlook.com',
        route: 'Leeds to Sheffield',
        vanType: 'Large',
        pickupDate: 'Jul 14, 2015',
        price: '$200.00',
        status: 'Not booked'
    },
    {
        ref: 'Q12363',
        customer: 'robinsonfrances@blackburn.com',
        route: 'Coventry to Liverpool',
        vanType: 'Large',
        pickupDate: 'May 1, 2023',
        price: '$502.00',
        status: 'Not booked'
    },
    {
        ref: 'Q12360',
        customer: 'shanewilson@yahoo.co.uk',
        route: 'Bristol to Leeds',
        vanType: 'Small',
        pickupDate: 'Sep 26, 2021',
        price: '$500.00',
        status: 'Not booked'
    },
    {
        ref: 'Q12359',
        customer: 'sparsons@evans.org',
        route: 'Leeds to Birmingham',
        vanType: 'Large',
        pickupDate: 'May 19, 2018',
        price: '$400.00',
        status: 'Not booked'
    }
];

// Main Admin Panel Component
const AdminPanel = () => {
    const [currentPage, setCurrentPage] = useState('dashboard');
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
        { key: 'ref', label: 'Booking Ref' },
        { key: 'customer', label: 'Customer' },
        { key: 'route', label: 'Route' },
        { key: 'vanType', label: 'Van Type' },
        { key: 'pickupDate', label: 'Pickup Date' },
        { key: 'price', label: 'Price' },
        { key: 'status', label: 'Status' },
        { key: 'actions', label: 'Actions' }
    ];

    const quotationColumns = [
        { key: 'ref', label: 'Quotation Ref' },
        { key: 'customer', label: 'Customer' },
        { key: 'route', label: 'Route' },
        { key: 'vanType', label: 'Van Type' },
        { key: 'pickupDate', label: 'Pickup Date' },
        { key: 'price', label: 'Price' },
        { key: 'status', label: 'Status' },
        { key: 'actions', label: 'Actions' }
    ];

    const sidebarItems = [
        { id: 'dashboard', label: 'Dashboard', icon: Package },
        { id: 'bookings', label: 'Bookings', icon: CheckSquare },
        { id: 'quotations', label: 'Quotations', icon: User }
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
                                <h1 className="text-xl font-semibold text-gray-900 font-poppins">Reliance Move</h1>
                            </div>
                        </div>

                        <div className="flex items-center space-x-3">
                            <ThemeToggle />
                            <div 
                                className="relative"
                                onMouseEnter={handleNotificationMouseEnter}
                                onMouseLeave={handleNotificationMouseLeave}
                            >
                                <button
                                    className="p-2 rounded-full text-gray-400 hover:text-gray-500 hover:bg-gray-100 relative"
                                >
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
                            <h2 className=''>Admin</h2>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="flex">
                {/* Sidebar */}
                <aside className={`${sidebarOpen ? 'block' : 'hidden'} lg:block w-64 bg-white shadow-sm min-h-screen`}>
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
                                        className={`w-full flex items-center px-4 py-2 text-sm font-medium rounded-md font-roboto ${currentPage === item.id
                                            ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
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
                    {currentPage === 'dashboard' && (
                        <div>
                            <DashboardStats />
                            <div className="grid grid-cols-1 gap-6">

                                <DataTable
                                    data={mockBookings}
                                    columns={bookingColumns}
                                    title="Recent Bookings"
                                    searchPlaceholder="Search bookings..."
                                />
                                <DataTable
                                    data={mockQuotations}
                                    columns={quotationColumns}
                                    title="Recent Quotations"
                                    searchPlaceholder="Search quotations..."
                                />
                            </div>
                        </div>
                    )}

                    {currentPage === 'bookings' && (
                        <div className="grid grid-cols-1 gap-6">
                            <DataTable
                                data={mockBookings}
                                columns={bookingColumns}
                                title="Bookings"
                                searchPlaceholder="Search bookings..."
                            />
                        </div>
                    )}

                    {currentPage === 'quotations' && (
                        <div className="grid grid-cols-1 gap-6">
                            <DataTable
                                data={mockQuotations}
                                columns={quotationColumns}
                                title="Quotations"
                                searchPlaceholder="Search quotations..."
                            />
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default AdminPanel;