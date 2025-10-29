import React, { useState } from 'react';
import { Bell, User, Package, CheckSquare, X, Search, Eye, ChevronLeft, ChevronRight, Menu } from 'lucide-react';

const DashboardStats = ({bookingDataLength, quoteDataLength, failedDataLength }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center">
          <div className="p-2 bg-blue-50 rounded-lg">
            <User className="h-6 w-6 text-blue-600" />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600 font-roboto">Total Quotations</p>
            <p className="text-2xl font-bold text-gray-900 font-poppins">{quoteDataLength}</p>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center">
          <div className="p-2 bg-green-50 rounded-lg">
            <Package className="h-6 w-6 text-green-600" />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600 font-roboto">Booking Confirm</p>
            <p className="text-2xl font-bold text-gray-900 font-poppins">{bookingDataLength}</p>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center">
          <div className="p-2 bg-red-50 rounded-lg">
            <X className="h-6 w-6 text-red-600" />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600 font-roboto">Failed Booking</p>
            <p className="text-2xl font-bold text-gray-900 font-poppins">{failedDataLength}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardStats;