import React from 'react';

const StatCard = ({ label, financialValue }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl px-6 py-4 shadow-sm flex flex-col gap-1.5">
      <span className="text-sm font-medium text-slate-500">
        {label}
      </span>
      <span className="text-2xl font-bold text-slate-900">
        {financialValue}
      </span>
    </div>
  );
};

export default StatCard;
