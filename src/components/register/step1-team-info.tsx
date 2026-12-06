"use client";

import { useState } from "react";
import { Rocket } from "lucide-react";

interface Step1TeamInfoProps {
  formData: {
    team_name: string;
    captain_name: string;
    captain_phone: string;
    city: string;
  };
  onChange: (data: Partial<{
    team_name: string;
    captain_name: string;
    captain_phone: string;
    city: string;
  }>) => void;
  onNext: () => void;
}

export default function Step1TeamInfo({ formData, onChange, onNext }: Step1TeamInfoProps) {
  const [isValidPhone, setIsValidPhone] = useState(false);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const phoneRegex = /^[6-9]\d{9}$/;
    setIsValidPhone(phoneRegex.test(value));
    onChange({ captain_phone: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.team_name && formData.captain_name && isValidPhone && formData.city) {
      onNext();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-6">Team Information</h2>
        <p className="text-slate-400 mb-6">Enter your team details</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="team_name" className="block text-sm font-medium text-slate-300 mb-2">
            Team Name *
          </label>
          <input
            type="text"
            id="team_name"
            value={formData.team_name}
            onChange={(e) => onChange({ team_name: e.target.value })}
            required
            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
            placeholder="e.g., Thunder Bolts"
          />
        </div>

        <div>
          <label htmlFor="city" className="block text-sm font-medium text-slate-300 mb-2">
            City/Area *
          </label>
          <input
            type="text"
            id="city"
            value={formData.city}
            onChange={(e) => onChange({ city: e.target.value })}
            required
            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
            placeholder="e.g., Mumbai"
          />
        </div>

        <div className="md:col-span-2">
          <label htmlFor="captain_name" className="block text-sm font-medium text-slate-300 mb-2">
            Captain&apos;s Full Name *
          </label>
          <input
            type="text"
            id="captain_name"
            value={formData.captain_name}
            onChange={(e) => onChange({ captain_name: e.target.value })}
            required
            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
            placeholder="e.g., Rajesh Kumar"
          />
        </div>

        <div>
          <label htmlFor="captain_phone" className="block text-sm font-medium text-slate-300 mb-2">
            Captain&apos;s WhatsApp Number *
          </label>
          <input
            type="tel"
            id="captain_phone"
            value={formData.captain_phone}
            onChange={handlePhoneChange}
            required
            pattern="[6-9][0-9]{9}"
            maxLength={10}
            className={`w-full px-4 py-3 bg-slate-800 border rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-colors ${
              formData.captain_phone && !isValidPhone ? 'border-red-500' : 'border-slate-700'
            }`}
            placeholder="e.g., 9876543210"
          />
          {formData.captain_phone && !isValidPhone && (
            <p className="text-red-400 text-sm mt-1">Please enter a valid 10-digit Indian mobile number</p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={!formData.team_name || !formData.captain_name || !formData.city || !isValidPhone}
        className="w-full md:w-auto inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-cyan-500/25"
      >
        Next: Add Players
        <Rocket className="ml-3 h-5 w-5" />
      </button>
    </form>
  );
}