import React from "react";
import { Link } from "react-router";

const LawyerAppointmentCard = ({ isAviable, handleAppointmentBtn, id }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-6">
      <h3 className="text-xl font-bold text-gray-900 text-center">
        Book an Appointment
      </h3>

      {/* Dashed Separator */}
      <div className="border-t border-dashed border-gray-300"></div>

      {/* Availability Header Status */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <span className="text-base font-bold text-gray-900">Availability</span>
        <span
          className={`${isAviable ? "bg-green-50 text-green-600" : "bg-orange-50 text-orange-600"} text-xs font-medium px-4 py-1.5 rounded-full border border-green-100`}
        >
          {isAviable ? "Lawyer Available Today" : "Not Available"}
        </span>
      </div>

      {/* Warning/Info Alert (Note: Content adapted text slightly from 'patient' to standard layout, you can adjust) */}
      {isAviable ? (
        <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 flex items-start gap-2">
          <span className="text-orange-500">⚠️</span>
          <p className="text-sm text-orange-600 font-medium leading-relaxed">
            Due to high patient volume, we are currently accepting appointments
            for today only. We appreciate your understanding and cooperation.
          </p>
        </div>
      ) : (
        <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 flex items-start gap-2">
          <span className="text-orange-500">⚠️</span>
          <p className="text-sm text-orange-600 font-medium leading-relaxed">
            Not Aviable today.
          </p>
        </div>
      )}

      {/* Action Button */}
      <button
        to={"/mybookings"}
        onClick={(e) => handleAppointmentBtn(id, e)}
        className={`w-full flex justify-center items-center text-white font-semibold py-3.5 px-4 rounded-full transition-colors duration-200 text-center text-base ${
          !isAviable
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-[#009911] hover:bg-green-700"
        }`}
        disabled={!isAviable}
      >
        Book Appointment Now
      </button>
    </div>
  );
};

export default LawyerAppointmentCard;
