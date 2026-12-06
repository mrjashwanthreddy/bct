"use client";

import { useState } from "react";
import { Rocket, Check, X, AlertCircle } from "lucide-react";
import Step1TeamInfo from "./step1-team-info";
import Step2Players from "./step2-players";
import Step3Payment from "./step3-payment";

interface Player {
  full_name: string;
  phone_number: string;
  player_role: string;
}

interface RegistrationFormProps {
  onRegistrationComplete?: (teamId: string) => void;
}

const TOURNAMENT_VPA = process.env.NEXT_PUBLIC_TOURNAMENT_VPA || 'tournament@bct';
const TOURNAMENT_AMOUNT = process.env.NEXT_PUBLIC_TOURNAMENT_AMOUNT || '500';

export default function MultiStepRegister({ onRegistrationComplete }: RegistrationFormProps) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string>('');
  const [showSuccess, setShowSuccess] = useState(false);

  const [formData, setFormData] = useState({
    team_name: '',
    captain_name: '',
    captain_phone: '',
    city: '',
    players: Array(6).fill({ full_name: '', phone_number: '', player_role: 'Batsman' }),
    utr_id: '',
    payment_screenshot_url: '',
  });

  const updateFormData = (data: Partial<typeof formData>) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch('/api/teams', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          team_name: formData.team_name,
          captain_name: formData.captain_name,
          captain_phone: formData.captain_phone,
          city: formData.city,
          utr_id: formData.utr_id,
          payment_screenshot_url: formData.payment_screenshot_url,
          players: formData.players,
        }),
      });

      const resData = await response.json();

      if (!response.ok) {
        throw new Error(resData.error || 'Failed to submit registration');
      }

      setShowSuccess(true);
      onRegistrationComplete?.(resData.teamId);
    } catch (err: any) {
      setError(err.message || 'Failed to submit registration. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const ProgressIndicator = () => (
    <div className="flex justify-center items-center mb-8">
      <div className="flex items-center">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
              step === s ? 'bg-cyan-400 text-slate-900' : 'bg-slate-800 text-slate-400'
            }`}>
              {step < s ? '✓' : s}
            </div>
            <div className={`px-4 ${
              s < step ? 'text-cyan-400' : s === step ? 'text-white' : 'text-slate-400'
            }`}>
              {s === 1 && 'Team Info'}
              {s === 2 && 'Players'}
              {s === 3 && 'Payment'}
            </div>
            {s < 3 && (
              <div className="w-16 h-1 bg-slate-700">
                <div className={`h-full transition-all ${
                  s < step ? 'bg-cyan-400' : 'bg-slate-700'
                }`} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  if (showSuccess) {
    return (
      <div className="max-w-2xl mx-auto text-center py-12">
        <div className="bg-green-500/20 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
          <Check className="h-12 w-12 text-green-400" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-4">Registration Submitted!</h2>
        <p className="text-slate-300 mb-6">
          Thank you for registering your team. Your submission is pending admin verification.
          You will be contacted at {formData.captain_phone} once approved.
        </p>
        <div className="bg-slate-800/50 rounded-xl p-6 mb-8">
          <h3 className="text-lg font-semibold text-cyan-400 mb-3">What happens next?</h3>
          <ul className="text-left space-y-2 text-slate-300">
            <li className="flex items-start">
              <span className="text-cyan-400 mr-2 mt-1">{'•'}</span>
              <span>Admin will verify your payment screenshot and UTR</span>
            </li>
            <li className="flex items-start">
              <span className="text-cyan-400 mr-2 mt-1">{'•'}</span>
              <span>You'll receive confirmation via WhatsApp</span>
            </li>
            <li className="flex items-start">
              <span className="text-cyan-400 mr-2 mt-1">{'•'}</span>
              <span>Your team will appear on the Confirmed Teams list</span>
            </li>
          </ul>
        </div>
        <p className="text-slate-500 text-sm">
          UPI ID: {TOURNAMENT_VPA} | Amount: ₹{TOURNAMENT_AMOUNT}
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {error && (
        <div className="bg-red-500/20 border border-red-500 rounded-xl p-4 mb-6 flex items-center">
          <AlertCircle className="h-5 w-5 text-red-400 mr-3" />
          <span className="text-red-300">{error}</span>
        </div>
      )}

      {isSubmitting && (
        <div className="bg-blue-500/20 border border-blue-500 rounded-xl p-4 mb-6 flex items-center justify-center">
          <div className="animate-spin rounded-full h-5 w-5 border-2 border-blue-400 border-t-transparent mr-3"></div>
          <span className="text-blue-300">Submitting registration...</span>
        </div>
      )}

      <div className="bg-slate-800/50 rounded-2xl p-8 mb-8">
        <ProgressIndicator />

        {step === 1 && (
          <Step1TeamInfo
            formData={{
              team_name: formData.team_name,
              captain_name: formData.captain_name,
              captain_phone: formData.captain_phone,
              city: formData.city,
            }}
            onChange={(data) => updateFormData(data)}
            onNext={handleNext}
          />
        )}

        {step === 2 && (
          <Step2Players
            formData={{ players: formData.players }}
            onChange={(data) => updateFormData(data)}
            onBack={handleBack}
            onNext={handleNext}
          />
        )}

        {step === 3 && (
          <Step3Payment
            formData={formData}
            onChange={(data) => updateFormData(data)}
            onBack={handleBack}
            onSubmit={handleSubmit}
          />
        )}
      </div>
    </div>
  );
}