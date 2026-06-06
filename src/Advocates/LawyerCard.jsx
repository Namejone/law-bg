
import { Link } from "react-router";

const LawyerCard = ({ lawyerData }) => {
  const { name, image, experiance, expertise, license__no, index, availabilityDays } = lawyerData;

  // Ajker Weekday te Abiable ace ki na seta check kore true false return korbe.
  const dayName = new Date().toLocaleDateString("en-US", { weekday: "long" });
  const isAviable = availabilityDays.includes(dayName);


  return (
    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 p-5 bg-white border border-gray-200 rounded-2xl shadow-sm">
      <div className="w-full sm:w-[150px] h-[150px] bg-[#c4c4c4] rounded-xl flex-shrink-0 overflow-hidden">
        <img src={image} alt="Lawyer" className="w-full h-full object-cover" />
      </div>

      <div className="flex-1 w-full flex flex-col items-start justify-between h-full min-h-[150px]">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className={`px-3 py-1 text-xs font-medium ${!isAviable && "bg-orange-50 text-orange-400"} bg-[#e8f7ee] text-[#28a745] rounded-full`}>
              {
                isAviable ? "Available" : "Not Available"
              }
            </span>
            <span className="px-3 py-1 text-xs font-medium bg-[#eef2ff] text-[#4f46e5] rounded-full">
              {experiance}+ Years Experience
            </span>
          </div>

          <h3 className="text-xl font-bold text-gray-900 mb-1">{name}</h3>
          <p className="text-sm text-gray-500 mb-1">{expertise}</p>

          <div className="flex items-center gap-1.5 text-sm text-gray-600 mb-2">
            <svg
              className="w-4 h-4 text-gray-500"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
            <span>License No: {license__no}</span>
          </div>
        </div>
        <Link
          to={`/lawyerdetails/${index}`}
          className="w-full py-2 px-4 border text-center font-bold border-[#0066cc] text-[#0066cc] text-sm rounded-full bg-transparent hover:bg-[#0066cc]/5 transition-colors duration-200"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default LawyerCard;
