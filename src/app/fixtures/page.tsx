import { Calendar, Trophy, Users, Shield } from "lucide-react";

type Fixture = {
  id: string;
  match_number: number;
  group: string;
  team1: { name: string; logo: string };
  team2: { name: string; logo: string };
  date: string;
  time: string;
  venue: string;
  status: "upcoming" | "live" | "completed";
  result?: string;
};

type BracketMatch = {
  id: string;
  round: string;
  team1?: { name: string; score?: string };
  team2?: { name: string; score?: string };
  winner?: string;
  date: string;
  time: string;
  status: "upcoming" | "live" | "completed";
};

// Mock fixtures data - in production, fetch from API
const groupStageFixtures: Fixture[] = [
  { id: "1", match_number: 1, group: "A", team1: { name: "Team Alpha", logo: "" }, team2: { name: "Team Beta", logo: "" }, date: "2024-03-15", time: "09:00", venue: "Main Ground", status: "upcoming" },
  { id: "2", match_number: 2, group: "A", team1: { name: "Team Gamma", logo: "" }, team2: { name: "Team Delta", logo: "" }, date: "2024-03-15", time: "10:30", venue: "Main Ground", status: "upcoming" },
  { id: "3", match_number: 3, group: "A", team1: { name: "Team Alpha", logo: "" }, team2: { name: "Team Gamma", logo: "" }, date: "2024-03-15", time: "14:00", venue: "Main Ground", status: "upcoming" },
  { id: "4", match_number: 4, group: "A", team1: { name: "Team Beta", logo: "" }, team2: { name: "Team Delta", logo: "" }, date: "2024-03-15", time: "15:30", venue: "Main Ground", status: "upcoming" },
  { id: "5", match_number: 5, group: "A", team1: { name: "Team Alpha", logo: "" }, team2: { name: "Team Delta", logo: "" }, date: "2024-03-16", time: "09:00", venue: "Main Ground", status: "upcoming" },
  { id: "6", match_number: 6, group: "A", team1: { name: "Team Beta", logo: "" }, team2: { name: "Team Gamma", logo: "" }, date: "2024-03-16", time: "10:30", venue: "Main Ground", status: "upcoming" },
];

const knockoutFixtures: BracketMatch[] = [
  { id: "q1", round: "Quarter-Final 1", team1: { name: "Group A Winner", score: "157/8" }, team2: { name: "Group B Runner-up", score: "142/10" }, winner: "Group A Winner", date: "2024-03-22", time: "09:00", status: "completed" },
  { id: "q2", round: "Quarter-Final 2", team1: { name: "Group B Winner", score: "145/6" }, team2: { name: "Group C Runner-up", score: "162/9" }, winner: "Group C Runner-up", date: "2024-03-22", time: "14:00", status: "completed" },
  { id: "q3", round: "Quarter-Final 3", team1: { name: "Group C Winner", score: "178/5" }, team2: { name: "Group D Runner-up", score: "134/10" }, winner: "Group C Winner", date: "2024-03-23", time: "09:00", status: "upcoming" },
  { id: "q4", round: "Quarter-Final 4", team1: { name: "Group D Winner", score: "192/4" }, team2: { name: "Group A Runner-up", score: "148/9" }, winner: "Group D Winner", date: "2024-03-23", time: "10:30", status: "upcoming" },
  { id: "s1", round: "Semi-Final 1", team1: { name: "Group C Winner" }, team2: { name: "Group B Runner-up" }, date: "2024-03-24", time: "09:00", status: "upcoming" },
  { id: "s2", round: "Semi-Final 2", team1: { name: "Group D Winner" }, team2: { name: "Group C Runner-up" }, date: "2024-03-24", time: "14:00", status: "upcoming" },
  { id: "f1", round: "Final", team1: { name: "Semi-Final 1 Winner" }, team2: { name: "Semi-Final 2 Winner" }, date: "2024-03-25", time: "14:00", status: "upcoming" },
  { id: "t1", round: "Third Place", team1: { name: "Semi-Final 1 Runner-up" }, team2: { name: "Semi-Final 2 Runner-up" }, date: "2024-03-25", time: "09:00", status: "upcoming" },
];

export const metadata = {
  title: "Fixtures - BCT Flood Light Cricket Tournament",
  description: "View the match schedule and fixtures for the BCT Flood Light Cricket Tournament",
};

export default function FixturesPage() {
  const stats = {
    totalMatches: groupStageFixtures.length + knockoutFixtures.length,
    upcoming: [...groupStageFixtures, ...knockoutFixtures].filter(f => f.status === "upcoming").length,
    completed: [...groupStageFixtures, ...knockoutFixtures].filter(f => f.status === "completed").length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-cyan-400">
            Match Fixtures
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Tournament schedule with group stage and knockout fixtures
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-slate-800/50 rounded-xl p-6 text-center">
            <Calendar className="h-10 w-10 text-cyan-400 mx-auto mb-3" />
            <p className="text-3xl font-bold text-white">{stats.totalMatches}</p>
            <p className="text-slate-400 text-sm">Total Matches</p>
          </div>

          <div className="bg-slate-800/50 rounded-xl p-6 text-center">
            <Users className="h-10 w-10 text-cyan-400 mx-auto mb-3" />
            <p className="text-3xl font-bold text-white">{stats.upcoming}</p>
            <p className="text-slate-400 text-sm">Upcoming</p>
          </div>

          <div className="bg-slate-800/50 rounded-xl p-6 text-center">
            <Trophy className="h-10 w-10 text-cyan-400 mx-auto mb-3" />
            <p className="text-3xl font-bold text-white">{stats.completed}</p>
            <p className="text-slate-400 text-sm">Completed</p>
          </div>
        </div>

        {/* Group Stage */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-cyan-400 mb-8 flex items-center">
            <Shield className="h-8 w-8 mr-3" />
            Group Stage
          </h2>

          <div className="space-y-6">
            {Array.from(new Set(groupStageFixtures.map(f => f.group))).map(group => (
              <div key={group} className="bg-slate-800/50 rounded-xl p-6 border border-cyan-500/20">
                <h3 className="text-xl font-semibold text-white mb-4">Group {group}</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {groupStageFixtures.filter(f => f.group === group).map(fixture => (
                    <div
                      key={fixture.id}
                      className="bg-slate-700/30 rounded-lg p-4 flex justify-between items-center"
                    >
                      <div>
                        <p className="text-cyan-400 font-medium text-sm">
                          Match {fixture.match_number}
                        </p>
                        <p className="text-slate-200">
                          {fixture.team1.name} vs {fixture.team2.name}
                        </p>
                        <p className="text-slate-400 text-xs">
                          {fixture.date} • {fixture.time} • {fixture.venue}
                        </p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        fixture.status === 'upcoming'
                          ? 'bg-cyan-500/20 text-cyan-400'
                          : fixture.status === 'live'
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-gray-500/20 text-gray-400'
                      }`}>
                        {fixture.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Knockout Stage */}
        <section>
          <h2 className="text-3xl font-bold text-cyan-400 mb-8 flex items-center">
            <Trophy className="h-8 w-8 mr-3" />
            Knockout Stage
          </h2>

          <div className="grid gap-6">
            {knockoutFixtures.map(match => (
              <div
                key={match.id}
                className="bg-slate-800/50 rounded-xl p-6 border border-cyan-500/20"
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="text-slate-400">{match.round}</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    match.status === 'upcoming'
                      ? 'bg-cyan-500/20 text-cyan-400'
                      : match.status === 'live'
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-gray-500/20 text-gray-400'
                  }`}>
                    {match.status}
                  </span>
                </div>

                <div className="grid md:grid-cols-3 gap-4 items-center">
                  <div className="text-center">
                    <p className="text-slate-300 font-medium">{match.team1?.name}</p>
                    {match.team1?.score && (
                      <p className="text-cyan-400 text-sm">{match.team1.score}</p>
                    )}
                  </div>

                  <div className="text-center">
                    {match.winner ? (
                      <>
                        <p className="text-cyan-400 font-bold text-lg">WON</p>
                        <p className="text-slate-400 text-sm">{match.date}</p>
                      </>
                    ) : (
                      <span className="text-slate-500">vs</span>
                    )}
                  </div>

                  <div className="text-center">
                    <p className="text-slate-300 font-medium">{match.team2?.name}</p>
                    {match.team2?.score && (
                      <p className="text-cyan-400 text-sm">{match.team2.score}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}