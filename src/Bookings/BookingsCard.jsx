import React from "react";

const BookingsCard = ({ singleAppointment, handleCancelAppointment }) => {
  const { index, name, expertise, consultationFee } = singleAppointment;
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sm:p-8 space-y-6 mb-4">
      {/* Card Header and Details */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{name}</h2>
          <p className="text-sm font-medium text-gray-500">{expertise}</p>
        </div>

        <div className="text-left sm:text-right">
          <p className="text-base text-gray-600">
            Appointment Fee : {consultationFee} Taka
          </p>
        </div>
      </div>

      {/* Dotted Separator line */}
      <div className="border-t-2 border-dotted border-gray-200 -mx-6 sm:-mx-8"></div>

      {/* Action Button */}
      <div>
        <button
          onClick={(e) => handleCancelAppointment(e, index)}
          className="w-full text-center border-2 border-red-500 rounded-full text-red-500 hover:bg-red-50 transition-colors duration-200 py-3 text-lg font-semibold"
        >
          Cancel Appointment
        </button>
      </div>
    </div>
  );
};

export default BookingsCard;
