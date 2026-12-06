"use client";

import { useState } from "react";
import { Rocket, Users, Trash2, Plus } from "lucide-react";

interface Player {
  full_name: string;
  phone_number: string;
  player_role: 'Batsman' | 'Bowler' | 'All-rounder' | 'Wicket-keeper';
}

interface Step2PlayersProps {
  formData: {
    players: Player[];
  };
  onChange: (data: Partial<{ players: Player[] }>) => void;
  onBack: () => void;
  onNext: () => void;
}

const playerRoles = [
  { value: 'Batsman', label: 'Batsman' },
  { value: 'Bowler', label: 'Bowler' },
  { value: 'All-rounder', label: 'All-rounder' },
  { value: 'Wicket-keeper', label: 'Wicket-keeper' },
];

export default function Step2Players({ formData, onChange, onBack, onNext }: Step2PlayersProps) {
  const [isValidPhone, setIsValidPhone] = useState<boolean[]>(Array(6).fill(false));

  const addPlayer = () => {
    if (formData.players.length < 6) {
      onChange({
        players: [
          ...formData.players,
          { full_name: '', phone_number: '', player_role: 'Batsman' }
        ]
      });
    }
  };

  const removePlayer = (index: number) => {
    if (formData.players.length > 0) {
      const newPlayers = [...formData.players];
      newPlayers.splice(index, 1);
      // Ensure we always have exactly 6 player slots
      while (newPlayers.length < 6) {
        newPlayers.push({ full_name: '', phone_number: '', player_role: 'Batsman' });
      }
      onChange({ players: newPlayers });
    }
  };

  const updatePlayer = (index: number, field: keyof Player, value: string) => {
    const newPlayers = [...formData.players];
    // Type assertion needed for strict union types
    (newPlayers[index] as any)[field] = value;
    onChange({ players: newPlayers });
  };

  const handlePhoneChange = (index: number, value: string) => {
    const newPhones = [...isValidPhone];
    const phoneRegex = /^[6-9]\d{9}$/;
    newPhones[index] = phoneRegex.test(value);
    setIsValidPhone(newPhones);
    updatePlayer(index, 'phone_number', value);
  };

  const allPhonesValid = isValidPhone.every(Boolean);
  const allPlayersComplete = formData.players.every(p => p.full_name && p.phone_number && p.player_role);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (allPlayersComplete && allPhonesValid) {
      onNext();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-6">Squad Roster (6 Players)</h2>
        <p className="text-slate-400 mb-4">Enter details for all 6 players. No substitutions allowed after registration.</p>
        <p className="text-cyan-400 font-medium">Required: Full Name, Mobile Number, Role</p>
      </div>

      <div className="space-y-4">
        {formData.players.map((player, index) => (
          <div key={index} className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-cyan-400">Player {index + 1}</h3>
              <div className="flex gap-2">
                {formData.players.length === 6 && (
                  <button
                    type="button"
                    onClick={() => removePlayer(index)}
                    className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/20 rounded-full"
                    title="Remove player"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={player.full_name}
                  onChange={(e) => updatePlayer(index, 'full_name', e.target.value)}
                  required
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500"
                  placeholder={`Player ${index + 1} Name`}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  value={player.phone_number}
                  onChange={(e) => handlePhoneChange(index, e.target.value)}
                  required
                  pattern="[6-9][0-9]{9}"
                  maxLength={10}
                  className={`w-full px-3 py-2 bg-slate-900 border rounded-lg text-white placeholder-slate-400 transition-colors ${
                    player.phone_number && !isValidPhone[index] ? 'border-red-500' : 'border-slate-700'
                  }`}
                  placeholder="9876543210"
                />
                {player.phone_number && !isValidPhone[index] && (
                  <p className="text-red-400 text-xs mt-1">Invalid mobile number</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Player Role *
                </label>
                <select
                  value={player.player_role}
                  onChange={(e) => updatePlayer(index, 'player_role', e.target.value)}
                  required
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-cyan-500"
                >
                  {playerRoles.map(role => (
                    <option key={role.value} value={role.value}>{role.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-between pt-4">
        <button
          type="button"
          onClick={onBack}
          className="px-6 py-3 text-base font-medium text-slate-300 hover:text-white bg-slate-800 rounded-full hover:bg-slate-700 transition-colors"
        >
          Back to Team Info
        </button>

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={!allPlayersComplete || !allPhonesValid}
            className="px-8 py-3 text-lg font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-cyan-500/25"
          >
            Next: Payment
            <Rocket className="ml-3 h-5 w-5 inline" />
          </button>
        </div>
      </div>
    </form>
  );
}