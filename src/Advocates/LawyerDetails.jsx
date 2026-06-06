
import { useLoaderData, useNavigate, useParams } from "react-router";
import LawyerDetailsCard from "./LawyerDetailsCard";
import LawyerAppointmentCard from "./LawyerAppointmentCard";
import { getLocalstorageData, saveToLocalStorage } from "../utils/Utils";
import { toast } from "react-toastify";

const LawyerDetails = () => {
  const { id } = useParams();
  const lawyersData = useLoaderData();
  const singleLawyer = lawyersData.find((lawerData) => lawerData.index == id);
  const navigateToBooking = useNavigate();

  // Ajker Weekday te Abiable ace ki na seta check kore true false return korbe.
  const dayName = new Date().toLocaleDateString("en-US", { weekday: "long" });
  const isAviable = singleLawyer.availabilityDays.includes(dayName);

  // Handle Book Appointment.
  const handleAppointmentBtn = (id, e) => {
    e.preventDefault();

    const localstorageDatas = getLocalstorageData();
    if (localstorageDatas.includes(id)) {
      toast.warn("Allready Booked.");
      return;
    }
    navigateToBooking("/mybookings");
    saveToLocalStorage(id);
  };

  return (
    <div className="py-10 lg:py-15">
      <div className="container">
        <div className="bg-gray-200 rounded-3xl mb-6 py-8 lg:py-15">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-extrabold text-2xl lg:text-4xl mb-4">
              Lawyer’s Profile Details
            </h2>
            <p>
              Lorem ipsum dolor sit amet consectetur. Sit enim blandit orci
              tortor amet ut. Suscipit sed est fermentum magna. Quis vitae
              tempus facilisis turpis imperdiet mattis donec dignissim volutpat.
            </p>
          </div>
        </div>

        {/* 1. Profile Card */}
        <LawyerDetailsCard singleLawyer={singleLawyer}></LawyerDetailsCard>

        {/* 2. Appointment Card */}
        <LawyerAppointmentCard
          id={id}
          isAviable={isAviable}
          handleAppointmentBtn={handleAppointmentBtn}
        ></LawyerAppointmentCard>
      </div>
    </div>
  );
};

export default LawyerDetails;
