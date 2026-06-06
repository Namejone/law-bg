import React from "react";

const LawyerDetailsCard = ({ singleLawyer }) => {
  const {
    name,
    experiance,
    expertise,
    license__no,
    availabilityDays,
    consultationFee,
    image,
  } = singleLawyer;

  return (
    <div>
      <div className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col md:flex-row gap-6 items-start md:items-center shadow-sm mb-6">
        {/* Gray Placeholder Image */}
        <div className="w-full md:w-48 h-48 bg-gray-300 rounded-2xl flex-shrink-0">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover object-top"
          />
        </div>

        {/* Profile Details */}
        <div className="space-y-3 w-full">
          <span className="inline-block bg-blue-50 text-blue-600 text-xs font-semibold px-3 py-1 rounded-full">
            {experiance}+ Years Experience
          </span>

          <h2 className="text-2xl font-bold text-gray-900">{name}</h2>

          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
            <span>{expertise}</span>
            <div className="flex items-center gap-1">
              <span className="border border-gray-400 rounded-full w-4 h-4 flex items-center justify-center text-[10px]">
                R
              </span>
              <span>License No: {license__no}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="text-gray-700 font-medium">Availability</span>

            {availabilityDays.map((day, index) => (
              <span
                key={index}
                className="bg-orange-50 text-orange-500 border border-orange-200 text-xs px-3 py-1 rounded-full"
              >
                {day}
              </span>
            ))}
          </div>

          <div className="text-sm font-medium text-gray-700">
            Consultation Fee:
            <span className="text-green-600 font-bold ml-1">
              Taka : {consultationFee}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LawyerDetailsCard;
