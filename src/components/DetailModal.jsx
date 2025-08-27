import React from 'react';
import { X, ArrowLeft } from 'lucide-react';

const DetailModal = ({ isOpen, onClose, data, type }) => {
  if (!isOpen || !data) return null;

  const getStatusColor = (status) => {
    switch (status) {
      case 'Paid':
        return 'bg-green-100 text-green-800';
      case 'Failed':
        return 'bg-red-100 text-red-800';
      case 'Not booked':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <button
              onClick={onClose}
              className="p-2 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div>
              <h2 className="text-xl font-semibold text-gray-900 font-poppins">
                {type === 'booking' ? 'Booking Details' : 'Quotation Details'}: {data.ref}
              </h2>
              <p className="text-sm text-gray-500 font-inter">Created on {data.pickupDate}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors font-roboto"
          >
            Back to List
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column */}
            <div className="space-y-6">
              {/* Customer Information */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 font-poppins mb-4">Customer Information</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">Name</label>
                    <p className="text-gray-900 font-inter">N/A</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">Email</label>
                    <p className="text-gray-900 font-inter">{data.customer}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">Phone</label>
                    <p className="text-gray-900 font-inter">N/A</p>
                  </div>
                </div>
              </div>

              {/* Pickup Details */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 font-poppins mb-4">Pickup Details</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">Date</label>
                    <p className="text-gray-900 font-inter">{data.pickupDate}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">Time</label>
                    <p className="text-gray-900 font-inter">-</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">Address</label>
                    <p className="text-gray-900 font-inter">N/A</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Booking Information */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 font-poppins mb-4">Booking Information</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">Status</label>
                    <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full font-roboto ${getStatusColor(data.status)}`}>
                      {data.status}
                    </span>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">Price</label>
                    <p className="text-2xl font-bold text-green-600 font-poppins">{data.price}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">Van Type</label>
                    <p className="text-gray-900 font-inter">{data.vanType}</p>
                  </div>
                </div>
              </div>

              {/* Drop-off Details */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 font-poppins mb-4">Drop-off Details</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">Date</label>
                    <p className="text-gray-900 font-inter">10/3/2022</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">Time</label>
                    <p className="text-gray-900 font-inter">-</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">Address</label>
                    <p className="text-gray-900 font-inter">N/A</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Information Section */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 font-poppins mb-4">Additional Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">Route</label>
                <p className="text-gray-900 font-inter">{data.route}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">Workers Required</label>
                <p className="text-gray-900 font-inter">-</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">Distance</label>
                <p className="text-gray-900 font-inter">- km</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">Duration</label>
                <p className="text-gray-900 font-inter">-</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">Items to Dismantle</label>
                <p className="text-gray-900 font-inter">-</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">Items to Assemble</label>
                <p className="text-gray-900 font-inter">-</p>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end space-x-3 p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors font-roboto"
          >
            Close
          </button>
          <button
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors font-roboto"
          >
            {type === 'booking' ? 'Edit Booking' : 'Convert to Booking'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DetailModal;
