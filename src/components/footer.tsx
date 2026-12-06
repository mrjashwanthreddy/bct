export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 mt-Auto">
      <div className="mx-auto max-w-7xl px-4 py-6">
        <div className="text-center text-slate-400">
          <p>&copy; {new Date().getFullYear()} BCT Flood Light Cricket Tournament. All rights reserved.</p>
          <p className="text-sm mt-1">Organized by BCT Sports Association</p>
        </div>
      </div>
    </footer>
  );
}