import Link from "next/link";
import { Rocket, Trophy, Users, Calendar } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-4 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-500/20 rounded-full filter blur-3xl animate-pulse" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/20 rounded-full filter blur-3xl" />
        </div>

        <div className="relative max-w-5xl mx-auto text-center">
          <div className="mb-6">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mb-4">
              <span className="text-3xl font-bold text-white">🏏</span>
            </div>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">
            BCT Flood Light
            <br />
            <span className="text-cyan-400">Cricket Tournament</span>
          </h1>

          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Annual tournament featuring 5-over cricket matches with 6 players per team.
            Register your squad and compete under the floodlights!
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link
              href="/register"
              className="group inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 shadow-lg hover:shadow-cyan-500/25"
            >
              Register Your Team
              <Rocket className="ml-2 h-5 w-5 group-hover:translate-y-1 transition-transform" />
            </Link>

            <Link
              href="/rules"
              className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-slate-300 hover:text-white bg-slate-800 rounded-full hover:bg-slate-700 transition-colors"
            >
              View Rules
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-slate-900/50">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-slate-800 rounded-xl p-6 text-center">
              <div className="w-12 h-12 mx-auto bg-cyan-500/20 rounded-full flex items-center justify-center mb-4">
                <Trophy className="h-6 w-6 text-cyan-400" />
              </div>
              <p className="text-3xl font-bold text-white">24 Teams</p>
              <p className="text-slate-400 text-sm">Max Registration</p>
            </div>

            <div className="bg-slate-800 rounded-xl p-6 text-center">
              <div className="w-12 h-12 mx-auto bg-cyan-500/20 rounded-full flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-cyan-400" />
              </div>
              <p className="text-3xl font-bold text-white">6 Players</p>
              <p className="text-slate-400 text-sm">Per Team</p>
            </div>

            <div className="bg-slate-800 rounded-xl p-6 text-center">
              <div className="w-12 h-12 mx-auto bg-cyan-500/20 rounded-full flex items-center justify-center mb-4">
                <Calendar className="h-6 w-6 text-cyan-400" />
              </div>
              <p className="text-3xl font-bold text-white">5 Overs</p>
              <p className="text-slate-400 text-sm">Per Match</p>
            </div>

            <div className="bg-slate-800 rounded-xl p-6 text-center">
              <div className="w-12 h-12 mx-auto bg-cyan-500/20 rounded-full flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-cyan-400" />
              </div>
              <p className="text-3xl font-bold text-white">4 Groups</p>
              <p className="text-slate-400 text-sm">Group Stage</p>
            </div>
          </div>
        </div>
      </section>

      {/* Format Section */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-cyan-400">
            Tournament Format
          </h2>

          <div className="bg-gradient-to-r from-slate-800 via-slate-900 to-slate-800 rounded-2xl p-8 border border-cyan-500/20">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-white mb-4">Group Stage</h3>
                <ul className="space-y-3 text-slate-300">
                  <li className="flex items-start">
                    <span className="text-cyan-400 mr-2 mt-1">•</span>
                    <span>24 teams divided into 4 groups of 6 teams each</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-cyan-400 mr-2 mt-1">•</span>
                    <span>Round-robin matches within each group</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-cyan-400 mr-2 mt-1">•</span>
                    <span>Top 2 teams from each group advance to knockouts</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-white mb-4">Knockout Stage</h3>
                <ul className="space-y-3 text-slate-300">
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
                    <span>Finals: Championship & Third place matches</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-cyan-900/20 to-blue-900/20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Play Under the Floodlights?
          </h2>
          <p className="text-lg text-slate-300 mb-8">
            Registration closes on the scheduled deadline. Don't miss out on the competition!
          </p>
          <Link
            href="/register"
            className="group inline-flex items-center justify-center px-10 py-4 text-xl font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 shadow-2xl hover:shadow-cyan-500/40"
          >
            Register Your Team Now
            <Rocket className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
}