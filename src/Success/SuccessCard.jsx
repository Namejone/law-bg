import React from "react";

const SuccessCard = ({ successItem }) => {
  const { id, image_url, count, title } = successItem;
  return (
    <div className="bg-[#F4F5F6] border border-[#E2E4E6] rounded-2xl p-8 flex flex-col items-center justify-between text-center min-h-[260px]">
      <div className="h-16 flex items-center justify-center mb-6">
        <img
          src={image_url}
          alt={title}
          className="max-h-full object-contain"
        />
      </div>
      <div>
        <h2 className="text-4xl font-bold text-[#111111] tracking-tight mb-2">
          {count}+
        </h2>
        <p className="text-[#666666] text-base font-medium">{title}</p>
      </div>
    </div>
  );
};

export default SuccessCard;
