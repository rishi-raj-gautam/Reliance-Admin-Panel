import React, { useState } from 'react';
import { Bell, User, Package, CheckSquare, X, Search, Eye, ChevronLeft, ChevronRight, Menu } from 'lucide-react';

const mockNotifications = [
  { id: 1, message: 'New booking received from hwilliams@farmer-bell.com', time: '2 minutes ago', unread: true },
  { id: 2, message: 'Payment confirmed for booking B12362', time: '1 hour ago', unread: true },
  { id: 3, message: 'Quotation Q12361 is expiring soon', time: '3 hours ago', unread: false },
  { id: 4, message: 'Monthly report is ready for download', time: '1 day ago', unread: false },
];

const NotificationsDropdown = ({ isOpen, onClose, onMouseEnter, onMouseLeave }) => {
  const handleNotificationClick = (notification) => {
    console.log('Notification clicked:', notification);
    // You can add your notification handling logic here
    // For example, mark as read, navigate to related page, etc.
  };

  if (!isOpen) return null;

  return (
    <div 
      className="absolute right-0 mt-2 w-80 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="px-4 py-2 border-b border-gray-200">
        <h3 className="text-sm font-medium text-gray-900 font-poppins">Notifications</h3>
      </div>
      <div className="max-h-96 overflow-y-auto">
        {mockNotifications.map((notification) => (
          <div 
            key={notification.id} 
            className={`px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors duration-150 ${notification.unread ? 'bg-blue-50' : ''}`}
            onClick={() => handleNotificationClick(notification)}
          >
            <p className="text-sm text-gray-900 font-inter">{notification.message}</p>
            <p className="text-xs text-gray-500 mt-1 font-roboto">{notification.time}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationsDropdown;