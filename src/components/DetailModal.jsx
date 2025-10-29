import React, { useState } from "react";
import { ArrowLeft, Loader2, Edit2, X, Check } from "lucide-react";

const DetailModal = ({ isOpen, onClose, data, type, onDataUpdate }) => {
  const [loading, setLoading] = useState(false);
  const [isEditingStatus, setIsEditingStatus] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState(data?.paymentStatus || "");

  if (!isOpen || !data) return null;

  const getStatusColor = (status) => {
    switch (status) {
      case "Success":
        return "bg-green-100 text-green-800";
      case "Failed":
        return "bg-red-100 text-red-800";
      case "In progress":
        return "bg-yellow-100 text-amber-500";
      case "canceled":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const completeBooking = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        "https://relaince-admin.onrender.com/api/booking/status",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id: data.id,
            status: "complete",
          }),
        }
      );
      
      if (!res.ok) throw new Error("Failed to update");
      
      alert("Booking marked as complete successfully.");
      
      // Trigger data reload in parent component
      if (onDataUpdate) {
        onDataUpdate();
      } else {
        onClose();
      }
    } catch (error) {
      console.error("Error updating booking status:", error);
      alert("Failed to update booking status.");
    } finally {
      setLoading(false);
    }
  };

  const updateBookingStatus = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        "https://relaince-admin.onrender.com/api/booking/status",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id: data.id,
            status: selectedStatus,
          }),
        }
      );
      
      if (!res.ok) throw new Error("Failed to update");
      
      alert("Booking status updated successfully.");
      setIsEditingStatus(false);
      
      // Trigger data reload in parent component
      if (onDataUpdate) {
        onDataUpdate();
      } else {
        onClose();
      }
    } catch (error) {
      console.error("Error updating booking status:", error);
      alert("Failed to update booking status.");
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = () => {
    setIsEditingStatus(true);
    setSelectedStatus(data.paymentStatus);
  };

  const handleCancelEdit = () => {
    setIsEditingStatus(false);
    setSelectedStatus(data.paymentStatus);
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
                {type === "booking" ? "Booking Details" : "Quotation Details"}:{" "}
                {data.ref}
              </h2>
              <p className="text-sm text-gray-500 font-inter">
                Created on {data.pickupDate}
              </p>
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
                <h3 className="text-lg font-semibold text-gray-900 font-poppins mb-4">
                  Customer Information
                </h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">
                      Name
                    </label>
                    <p className="text-gray-900 font-inter">
                      {data.username || "N/A"}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">
                      Email
                    </label>
                    <p className="text-gray-900 font-inter">
                      {data.email || "N/A"}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">
                      Phone
                    </label>
                    <p className="text-gray-900 font-inter">
                      {data.phoneNumber || "N/A"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Pickup Details */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 font-poppins mb-4">
                  Pickup Details
                </h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">
                      Date
                    </label>
                    <p className="text-gray-900 font-inter">
                      {data.pickupDate || "N/A"}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">
                      Time
                    </label>
                    <p className="text-gray-900 font-inter">
                      {data.pickupTime || "N/A"}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">
                      Address
                    </label>
                    <p className="text-gray-900 font-inter">
                      {data.pickupAddress.addressLine1 || "N/A"}
                    </p>
                    <p className="text-gray-900 font-inter">
                      {data.pickupAddress.addressLine2}
                    </p>
                    <p className="text-gray-900 font-inter">
                      {data.pickupAddress.city}
                    </p>
                    <p className="text-gray-900 font-inter">
                      {data.pickupAddress.country}
                    </p>
                    <p className="text-gray-900 font-inter">
                      {data.pickupAddress.postcode}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Booking Information */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 font-poppins mb-4">
                  Booking Information
                </h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">
                      Status
                    </label>
                    {isEditingStatus ? (
                      <div className="space-y-2">
                        <select
                          value={selectedStatus}
                          onChange={(e) => setSelectedStatus(e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 font-inter"
                        >
                          <option value="Success">Success</option>
                          <option value="Failed">Failed</option>
                          <option value="In progress">In Progress</option>
                          <option value="canceled">Canceled</option>
                        </select>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={updateBookingStatus}
                            disabled={loading}
                            className={`flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-white rounded-md transition-colors ${
                              loading
                                ? "bg-green-400 cursor-not-allowed"
                                : "bg-green-600 hover:bg-green-700"
                            }`}
                          >
                            {loading ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Check className="h-4 w-4" />
                            )}
                            Save
                          </button>
                          <button
                            onClick={handleCancelEdit}
                            disabled={loading}
                            className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-200 hover:bg-gray-300 rounded-md transition-colors"
                          >
                            <X className="h-4 w-4" />
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full font-roboto ${getStatusColor(
                            data.paymentStatus
                          )}`}
                        >
                          {data.paymentStatus}
                        </span>
                        {type === "booking" && (
                          <button
                            onClick={handleEditClick}
                            className="p-1 text-gray-500 hover:text-blue-600 transition-colors"
                            title="Edit status"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">
                      Price
                    </label>
                    <p className="text-2xl font-bold text-green-600 font-poppins">
                      {data.price}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">
                      Van Type
                    </label>
                    <p className="text-gray-900 font-inter">{data.vanType}</p>
                  </div>
                </div>
              </div>

              {/* Drop-off Details */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 font-poppins mb-4">
                  Drop-off Details
                </h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">
                      Date
                    </label>
                    <p className="text-gray-900 font-inter">
                      {data.dropDate || "N/A"}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">
                      Time
                    </label>
                    <p className="text-gray-900 font-inter">
                      {data.dropTime || "N/A"}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">
                      Address
                    </label>
                    <p className="text-gray-900 font-inter">
                      {data.dropAddress.addressLine1 || "N/A"}
                    </p>
                    <p className="text-gray-900 font-inter">
                      {data.dropAddress.addressLine2}
                    </p>
                    <p className="text-gray-900 font-inter">
                      {data.dropAddress.city}
                    </p>
                    <p className="text-gray-900 font-inter">
                      {data.dropAddress.country}
                    </p>
                    <p className="text-gray-900 font-inter">
                      {data.dropAddress.postcode}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Information Section */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 font-poppins mb-4">
              Additional Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">
                  Route
                </label>
                <p className="text-gray-900 font-inter">{data.route}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">
                  Workers Required
                </label>
                <p className="text-gray-900 font-inter">{data.worker}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">
                  Distance
                </label>
                <p className="text-gray-900 font-inter">
                  {data.distance} miles
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">
                  Duration
                </label>
                <p className="text-gray-900 font-inter">{data.duration}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">
                  Items to Dismantle
                </label>
                <p className="text-gray-900 font-inter">
                  {data.itemsToAssemble}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 font-roboto mb-1">
                  Items to Assemble
                </label>
                <p className="text-gray-900 font-inter">
                  {data.itemsToDismantle}
                </p>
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
          {type === "booking" && (
            <button 
              onClick={handleEditClick}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors font-roboto"
            >
              Edit Booking Status
            </button>
          )}

          <button
            className={`px-4 py-2 text-sm font-medium text-white rounded-md transition-colors font-roboto flex items-center gap-2
              ${loading
                ? "bg-blue-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
              }
            `}
            onClick={completeBooking}
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : (
              "Complete Booking"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DetailModal;