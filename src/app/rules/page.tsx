import { ScrollText, Shield, Clock, Award, Users } from "lucide-react";

export default function RulesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950">
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-cyan-400">
            Tournament Rules & Regulations
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Read these rules carefully before registering your team
          </p>
        </div>

        {/* Match Format Section */}
        <section className="bg-slate-800/50 rounded-2xl p-8 mb-8 border border-cyan-500/20">
          <div className="flex items-center mb-6">
            <Shield className="h-8 w-8 text-cyan-400 mr-3" />
            <h2 className="text-2xl font-bold text-white">Match Format</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-900/50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-cyan-400 mb-4">Game Details</h3>
              <ul className="space-y-3 text-slate-300">
                <li className="flex justify-between">
                  <span>Match Type:</span>
                  <span className="text-white font-medium">5 Overs per side</span>
                </li>
                <li className="flex justify-between">
                  <span>Teams per Match:</span>
                  <span className="text-white font-medium">2 teams</span>
                </li>
                <li className="flex justify-between">
                  <span>Boundary:</span>
                  <span className="text-white font-medium">Standard 30-yard circle</span>
                </li>
                <li className="flex justify-between">
                  <span>Batting Order:</span>
                  <span className="text-white font-medium">1-6 mandatory</span>
                </li>
              </ul>
            </div>

            <div className="bg-slate-900/50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-cyan-400 mb-4">Bowling Rules</h3>
              <ul className="space-y-3 text-slate-300">
                <li className="flex justify-between">
                  <span>Overs Limit:</span>
                  <span className="text-white font-medium">2-2-1-1</span>
                </li>
                <li className="flex justify-between">
                  <span>Bowler Rotation:</span>
                  <span className="text-white font-medium">Mandatory per over</span>
                </li>
                <li className="flex justify-between">
                  <span>No-Ball:</span>
                  <span className="text-white font-medium">1 extra ball + 1 run</span>
                </li>
                <li className="flex justify-between">
                  <span>Wide Ball:</span>
                  <span className="text-white font-medium">1 extra ball + 1 run</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Team Registration Rules */}
        <section className="bg-slate-800/50 rounded-2xl p-8 mb-8 border border-cyan-500/20">
          <div className="flex items-center mb-6">
            <Users className="h-8 w-8 text-cyan-400 mr-3" />
            <h2 className="text-2xl font-bold text-white">Team Registration Rules</h2>
          </div>

          <div className="space-y-4 text-slate-300">
            <div className="bg-slate-900/50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-cyan-400 mb-3">Player Requirements</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2 mt-1">•</span>
                  <span><strong>Exactly 6 players</strong> per team - no substitutes or additions allowed</span>
                </li>
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2 mt-1">•</span>
                  <span>Each player must provide: <strong>Full Name</strong> and <strong>Phone Number</strong></span>
                </li>
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2 mt-1">•</span>
                  <span>Players must be 18+ years old (proof at venue)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2 mt-1">•</span>
                  <span>One player per team must be designated as <strong>Captain</strong></span>
                </li>
              </ul>
            </div>

            <div className="bg-slate-900/50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-cyan-400 mb-3">Registration & Payment</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2 mt-1">•</span>
                  <span><strong>No changes allowed</strong> after team registration is submitted</span>
                </li>
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2 mt-1">•</span>
                  <span>Team name must be unique - no duplicates</span>
                </li>
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2 mt-1">•</span>
                  <span>Registration fee must be paid via UPI only</span>
                </li>
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2 mt-1">•</span>
                  <span>Upload clear screenshot of payment confirmation</span>
                </li>
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2 mt-1">•</span>
                  <span>Include <strong>UTR Number</strong> in registration form</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Tournament Format */}
        <section className="bg-slate-800/50 rounded-2xl p-8 mb-8 border border-cyan-500/20">
          <div className="flex items-center mb-6">
            <Award className="h-8 w-8 text-cyan-400 mr-3" />
            <h2 className="text-2xl font-bold text-white">Tournament Format</h2>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-cyan-400 mb-3">Group Stage</h3>
              <p className="text-slate-300 mb-3">
                24 teams divided into <strong>4 groups</strong> (6 teams each):
              </p>
              <ul className="space-y-2 ml-6 text-slate-300">
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2 mt-1">•</span>
                  <span>Round-robin matches within each group</span>
                </li>
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2 mt-1">•</span>
                  <span>League points: Win=2, No Result=1, Loss=0</span>
                </li>
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2 mt-1">•</span>
                  <span>Top 2 teams from each group advance to knockouts</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-cyan-400 mb-3">Knockout Stage</h3>
              <p className="text-slate-300 mb-3">
                From quarter-finals onwards:
              </p>
              <ul className="space-y-2 ml-6 text-slate-300">
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2 mt-1">•</span>
                  <span>Quarter-finals: Group 1 vs Group 2, Group 3 vs Group 4</span>
                </li>
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2 mt-1">•</span>
                  <span>Semi-finals: Cross-group matchups</span>
                </li>
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2 mt-1">•</span>
                  <span>Finals: Championship match + Third place playoff</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Conduct Rules */}
        <section className="bg-slate-800/50 rounded-2xl p-8 mb-8 border border-cyan-500/20">
          <div className="flex items-center mb-6">
            <Clock className="h-8 w-8 text-cyan-400 mr-3" />
            <h2 className="text-2xl font-bold text-white">Code of Conduct</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-cyan-400 mb-3">On Field</h3>
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2 mt-1">•</span>
                  <span>Maintain sportsman-like conduct at all times</span>
                </li>
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2 mt-1">•</span>
                  <span>Respect umpires and tournament officials</span>
                </li>
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2 mt-1">•</span>
                  <span>Unsporting behavior may lead to penalties</span>
                </li>
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2 mt-1">•</span>
                  <span>Abusive language or actions result in exclusion</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-cyan-400 mb-3">Match Timing</h3>
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2 mt-1">•</span>
                  <span>Each team must be ready <strong>15 mins before scheduled time</strong></span>
                </li>
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2 mt-1">•</span>
                  <span>Late arrival may result in forfeiture</span>
                </li>
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2 mt-1">•</span>
                  <span>Batting must commence on time</span>
                </li>
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2 mt-1">•</span>
                  <span>Tie-breakers: Super Over or boundary count</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Disclaimer */}
        <section className="bg-slate-900/50 rounded-2xl p-6 border border-cyan-500/20">
          <div className="flex items-start">
            <Shield className="h-6 w-6 text-cyan-400 mr-3 mt-1" />
            <div>
              <h3 className="text-lg font-semibold text-cyan-400 mb-2">Important Notes</h3>
              <p className="text-slate-300 text-sm">
                <strong>Registration Confirmation:</strong> Teams will be notified via WhatsApp once approved.
                Only approved teams will be shown on the official teams list.
              </p>
              <p className="text-slate-300 text-sm mt-2">
                <strong>Tournament Decisions:</strong> All decisions by the tournament committee and umpires are final and binding.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}