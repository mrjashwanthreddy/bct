// Shared database mock - replace with actual supabase/db in production

let teams: any[] = [];

export const db = {
  teams: {
    getAll: () => teams,
    getById: (id: string) => teams.find(t => t.id === id),
    getByStatus: (status: string) => teams.filter(t => t.status === status),
    add: (team: any) => {
      teams.push(team);
      return team;
    },
    updateById: (id: string, updates: any) => {
      const index = teams.findIndex(t => t.id === id);
      if (index !== -1) {
        teams[index] = { ...teams[index], ...updates };
        return teams[index];
      }
      return null;
    },
    findIndex: (id: string) => teams.findIndex(t => t.id === id)
  }
};
