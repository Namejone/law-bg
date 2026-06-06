import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { getLocalstorageData } from "../utils/Utils";
import Bookings from "../Bookings/Bookings";
import { toast } from "react-toastify";

const Booking = () => {
  const [localLowyer, setLocalLowyer] = useState([]);
  const lawyers = useLoaderData();
  useEffect(() => {
    const storedData = getLocalstorageData();

    setLocalLowyer(storedData.map(Number));
  }, []);

  const myAppointments = lawyers.filter((singleLawyer) =>
    localLowyer.includes(singleLawyer.index),
  );

  const handleCancelAppointment = (e, id) => {
    const newLawyers = localLowyer.filter((item) => item !== id);
    setLocalLowyer(newLawyers);
    localStorage.setItem("bookings", JSON.stringify(newLawyers));
    toast.success("Appointment Cancel Succesfully!", {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
    });
  };

  return (
    <div className="py-10 lg:py-20 bg-gray-50">
      <div className="container">
        <Bookings
          myAppointments={myAppointments}
          handleCancelAppointment={handleCancelAppointment}
        ></Bookings>
      </div>
    </div>
  );
};

export default Booking;
