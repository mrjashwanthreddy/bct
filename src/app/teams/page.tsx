import { Shield, Trophy, Users } from "lucide-react";
import { db } from "@/app/api/lib/db";

type Team = {
  id: string;
  team_name: string;
  captain_name: string;
  city: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  group: string | null;
  players: {
    full_name: string;
    phone_number: string;
    player_role: string;
  }[];
  created_at: string;
};

const getTeams = () => {
  // Get only approved teams for public view
  const approvedTeams = db.teams.getByStatus('APPROVED')
    .sort((a: any, b: any) => a.team_name.localeCompare(b.team_name))
    .map((t: any) => ({
      id: t.id,
      team_name: t.team_name,
      captain_name: t.captain_name,
      city: t.city,
      status: t.status,
      group: t.group,
      players: t.players || [],
      created_at: t.created_at
    }));

  return approvedTeams as Team[];
}

type Props = {
  searchParams?: { [key: string]: string | string[] | undefined };
};

export default function TeamsPage({}: Props) {
  const teams = getTeams();

  // Group teams by group
  const groups: { [key: string]: Team[] } = {};
  teams.forEach((team: Team) => {
    const groupName = team.group || 'Not Assigned';
    if (!groups[groupName]) {
      groups[groupName] = [];
    }
    groups[groupName].push(team);
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-cyan-400">
            Registered Teams
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Teams approved for participation in the BCT Flood Light Cricket Tournament
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-slate-800/50 rounded-xl p-6 text-center">
            <Shield className="h-10 w-10 text-cyan-400 mx-auto mb-3" />
            <p className="text-3xl font-bold text-white">{teams.length}</p>
            <p className="text-slate-400 text-sm">Approved Teams</p>
          </div>

          <div className="bg-slate-800/50 rounded-xl p-6 text-center">
            <div className="w-10 h-10 mx-auto bg-cyan-500/20 rounded-full flex items-center justify-center mb-3">
              <Trophy className="h-5 w-5 text-cyan-400" />
            </div>
            <p className="text-3xl font-bold text-white">4</p>
            <p className="text-slate-400 text-sm">Groups</p>
          </div>

          <div className="bg-slate-800/50 rounded-xl p-6 text-center">
            <Users className="h-10 w-10 text-cyan-400 mx-auto mb-3" />
            <p className="text-3xl font-bold text-white">{teams.length * 6}</p>
            <p className="text-slate-400 text-sm">Players</p>
          </div>
        </div>

        {/* Teams by Group */}
        {Object.entries(groups).map(([groupName, groupTeams]) => (
          <div key={groupName} className="mb-12">
            <h2 className="text-2xl font-bold text-cyan-400 mb-6 flex items-center">
              <Shield className="h-6 w-6 mr-3" />
              Group {groupName}
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {groupTeams.map((team: Team) => (
                <div
                  key={team.id}
                  className="bg-slate-800/50 rounded-xl p-5 border border-cyan-500/20 hover:bg-slate-800/70 transition-colors"
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-white">{team.team_name}</h3>
                    <span className="text-xs bg-cyan-500/20 text-cyan-400 px-2 py-1 rounded-full">
                      Approved
                    </span>
                  </div>

                  <div className="space-y-2 text-slate-300">
                    <p className="flex items-center">
                      <Shield className="h-4 w-4 mr-2 text-cyan-400" />
                      <span>{team.captain_name}</span>
                    </p>

                    <p className="flex items-center">
                      <Users className="h-4 w-4 mr-2 text-cyan-400" />
                      <span className="text-sm">{team.city}</span>
                    </p>
                  </div>

                  <div className="mt-4 pt-4 border-t border-slate-700">
                    <p className="text-xs text-slate-400 mb-2">Squad:</p>
                    <div className="flex flex-wrap gap-1">
                      {team.players?.map((player, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-slate-900/50 px-2 py-1 rounded"
                        >
                          {player.full_name.split(' ')[0]}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {teams.length === 0 && (
          <div className="text-center py-12">
            <div className="bg-slate-800/50 rounded-xl p-8">
              <Shield className="h-12 w-12 text-cyan-400/40 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">No Teams Registered Yet</h3>
              <p className="text-slate-400">
                Teams will appear here once they are approved by the tournament admins.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}