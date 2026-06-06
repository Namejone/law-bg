
import { useLoaderData } from "react-router";
import LawyerCard from "../Advocates/LawyerCard";
import { useState } from "react";

const BestLawyers = () => {
  const { lawerDatas } = useLoaderData();
  const [visibleCount, setVisibleCount] = useState(6);

  const handleShowMore = () => {
    setVisibleCount((prevCount) => prevCount + 6)
  }
  const lawersDatas = lawerDatas.slice(0, visibleCount);

  return (
    <section className="bg-white py-16 px-4 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
          Our Best Lawyers
        </h2>
        <p className="text-sm md:text-base text-gray-500 leading-relaxed">
          Our platform connects you with verified, experienced Lawyers across
          various specialties — all at your convenience. Whether it's a routine
          checkup or urgent consultation, book appointments in minutes and
          receive quality care you can trust.
        </p>
      </div>

      {/* Lawyers Grid Container */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 mb-7">
        {lawersDatas.map((lawyerData) => (
          <LawyerCard
            key={lawyerData.index}
            lawyerData={lawyerData}
          ></LawyerCard>
        ))}
      </div>
      {
        visibleCount < lawerDatas.length && (
          <div className="text-center">
            <button type="button" className="btn bg-[#0EA106] text-white rounded-4xl px-10" onClick={handleShowMore}>Show More</button>
          </div>
        )
      }

    </section>
  );
};

export default BestLawyers;
