import BookingsCard from "./BookingsCard";
import CustomShapeBarChart from "./CustomShapeBarChart";

const Bookings = ({ myAppointments, handleCancelAppointment }) => {

  return (
    <div>
      <div className="chart-wrapper">
        <CustomShapeBarChart myAppointments={myAppointments}></CustomShapeBarChart>
      </div>

      {/* Header and Sub-header section */}
      <div className="text-center mb-4 lg:mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
          My Today Appointments
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Our platform connects you with verified, experienced Lawyers across
          various specialties — all at your convenience.
        </p>
      </div>

      <div className="block">
        {myAppointments.length == 0 && (
          <div className="bg-gray-200 rounded-3xl mb-6 py-8 lg:py-15">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="font-extrabold text-2xl lg:text-4xl mb-4">
                Please Book A Appointment.
              </h2>
              <p>
                Sit enim blandit orci tortor amet ut. Suscipit sed est fermentum
                magna. Quis vitae tempus facilisis turpis imperdiet mattis donec
                dignissim volutpat.
              </p>
            </div>
          </div>
        )}

        {myAppointments.map((singleAppointment) => (
          <BookingsCard
            key={singleAppointment.index}
            singleAppointment={singleAppointment}
            handleCancelAppointment={handleCancelAppointment}
          ></BookingsCard>
        ))}
      </div>
    </div>
  );
};

export default Bookings;
