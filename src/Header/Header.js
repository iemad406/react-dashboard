import React from 'react';
import { Landmark, Bell, User } from 'lucide-react';
import { format } from 'date-fns';

const Header = ({ userName = 'Ibrahim Shakhatreh' }) => {
  
  const formattedDate = format(new Date(), 'EEEE, MMMM d, yyyy');

  return (
      <>
         <header className="w-full bg-white border border-slate-200 rounded-xl px-6 py-4 flex items-center justify-between shadow-sm">
      
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
            <Landmark className="w-5 h-5" />
          </div>
          <h1 className="text-lg font-semibold text-slate-900">
            {userName}
          </h1>
        </div>
        <p className="text-sm text-slate-500">
          {formattedDate}
        </p>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Notifications"
          className="relative p-2.5 text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
        >
          <Bell className="w-5 h-5" />
         
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        <button
          type="button"
          aria-label="User Profile"
          className="p-2.5 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-full transition-colors"
        >
          <User className="w-5 h-5" />
        </button>
      </div>
    </header>
      </>
  );
};

export default Header;

