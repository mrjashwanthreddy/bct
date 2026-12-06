"use client";

import { useState } from "react";
import { Rocket, Upload, Check, QrCode } from "lucide-react";
import { createClient } from "@supabase/supabase-js";

interface Step3PaymentProps {
  formData: {
    team_name: string;
    captain_name: string;
    captain_phone: string;
    city: string;
    utr_id: string;
    payment_screenshot_url: string;
    players: {
      full_name: string;
      phone_number: string;
      player_role: string;
    }[];
  };
  onChange: (data: Partial<{
    utr_id: string;
    payment_screenshot_url: string;
  }>) => void;
  onBack: () => void;
  onSubmit: () => void;
}

// Initialize Supabase client only if env vars are available
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

let supabase: ReturnType<typeof createClient> | null = null;
if (supabaseUrl && supabaseAnonKey) {
  supabase = createClient(supabaseUrl, supabaseAnonKey);
}

const TOURNAMENT_VPA = process.env.NEXT_PUBLIC_TOURNAMENT_VPA || 'tournament@bct';
const TOURNAMENT_AMOUNT = process.env.NEXT_PUBLIC_TOURNAMENT_AMOUNT || '500';

export default function Step3Payment({ formData, onChange, onBack, onSubmit }: Step3PaymentProps) {
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) {
      return;
    }

    // Check if Supabase is configured
    if (!supabase) {
      console.error('Supabase not configured. Check your environment variables.');
      alert('Payment upload is not available. Please contact tournament organizers.');
      return;
    }

    setScreenshot(file);

    // Create preview URL
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);

    // Upload to Supabase
    setUploading(true);
    const fileExt = file.name.split('.').pop();
    const fileName = `${formData.team_name}-${Date.now()}.${fileExt}`;

    const { data, error } = await supabase.storage
      .from('payment-receipts')
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false,
      });

    if (error) {
      console.error('Upload error:', error);
    } else {
      const publicUrl = supabase.storage
        .from('payment-receipts')
        .getPublicUrl(fileName).data.publicUrl;
      onChange({ payment_screenshot_url: publicUrl });
    }
    setUploading(false);
  };

  // Generate UPI link
  const upiLink = `upi://pay?pa=${TOURNAMENT_VPA}&pn=BCT%20Tournament&am=${TOURNAMENT_AMOUNT}&tr=${Date.now()}`;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-6">Payment Details</h2>
        <p className="text-slate-400 mb-4">Complete your registration by making the tournament payment</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Payment Details */}
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-slate-800 via-slate-900 to-slate-800 rounded-xl p-6 border border-cyan-500/20">
            <h3 className="text-xl font-semibold text-cyan-400 mb-4">Pay via UPI</h3>

            <div className="text-center space-y-4">
              <div className="bg-slate-900/50 rounded-lg p-4">
                <p className="text-slate-300 mb-2">Tournament Fee</p>
                <p className="text-3xl font-bold text-white">₹ {TOURNAMENT_AMOUNT}</p>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-4">
                <p className="text-slate-400 text-sm mb-1">UPI ID</p>
                <p className="text-cyan-400 font-medium text-lg">{TOURNAMENT_VPA}</p>
              </div>

              <a
                href={upiLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block w-48 h-48 bg-white rounded-xl flex items-center justify-center shadow-xl hover:scale-105 transition-transform"
              >
                <QrCode className="h-24 w-24 text-slate-900" />
              </a>

              <p className="text-xs text-slate-500">
                Click the QR code to open your UPI app
              </p>
            </div>
          </div>

          <div className="bg-slate-800/50 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-cyan-400 mb-4">Payment Information</h3>

            <div className="space-y-4 text-slate-300">
              <div>
                <label htmlFor="utr_id" className="block text-sm font-medium text-slate-300 mb-2">
                  UTR / Transaction ID *
                </label>
                <input
                  type="text"
                  id="utr_id"
                  value={formData.utr_id}
                  onChange={(e) => onChange({ utr_id: e.target.value })}
                  required
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500"
                  placeholder="e.g., 12345678901234567890"
                />
                <p className="text-xs text-slate-500 mt-1">Found in your bank transaction history</p>
              </div>
            </div>
          </div>
        </div>

        {/* Screenshot Upload */}
        <div className="bg-slate-800/50 rounded-xl p-6">
          <h3 className="text-xl font-semibold text-cyan-400 mb-4">Upload Payment Screenshot</h3>

          <div className="border-2 border-dashed border-slate-600 rounded-xl p-6 text-center mb-4">
            {previewUrl ? (
              <div className="space-y-4">
                <img
                  src={previewUrl}
                  alt="Payment Screenshot"
                  className="max-h-64 max-w-full mx-auto rounded-lg object-contain"
                />
                <button
                  type="button"
                  onClick={() => {
                    setScreenshot(null);
                    setPreviewUrl('');
                    onChange({ payment_screenshot_url: '' });
                  }}
                  className="text-red-400 hover:text-red-300 text-sm"
                >
                  Remove screenshot
                </button>
              </div>
            ) : (
              <label className="cursor-pointer">
                <Upload className="h-12 w-12 text-cyan-400 mx-auto mb-3" />
                <span className="text-cyan-400 font-medium">Click to upload</span>
                <span className="text-slate-500 text-sm block mt-1">PNG, JPG, WEBP (max 5MB)</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            )}
          </div>

          {uploading && (
            <div className="text-center py-4">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-cyan-400 border-t-transparent border-r-transparent"></div>
              <p className="text-slate-400 mt-2">Uploading screenshot...</p>
            </div>
          )}

          <p className="text-xs text-slate-500">
            * Required: UTR ID and payment screenshot must be submitted for verification
          </p>
        </div>
      </div>

      <div className="flex justify-between pt-4">
        <button
          type="button"
          onClick={onBack}
          className="px-6 py-3 text-base font-medium text-slate-300 hover:text-white bg-slate-800 rounded-full hover:bg-slate-700 transition-colors"
        >
          Back to Players
        </button>

        <button
          type="submit"
          onClick={onSubmit}
          disabled={!formData.utr_id || !formData.payment_screenshot_url}
          className="px-8 py-3 text-lg font-semibold text-white bg-gradient-to-r from-green-500 to-emerald-600 rounded-full hover:from-green-400 hover:to-emerald-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-green-500/25"
        >
          Submit Registration
          <Check className="ml-3 h-5 w-5 inline" />
        </button>
      </div>
    </div>
  );
}