import MultiStepRegister from "@/components/register/multi-step-register";

export const metadata = {
  title: "Register Team - BCT Flood Light Cricket Tournament",
  description: "Register your team for the annual BCT Flood Light Cricket Tournament",
};

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <MultiStepRegister />
      </div>
    </div>
  );
}