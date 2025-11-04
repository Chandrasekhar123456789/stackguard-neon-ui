export const auth = {
  signIn: async (email:string, password:string) => {
    if (!email || password.length < 6) throw new Error('Invalid credentials');
    if (typeof window !== 'undefined') localStorage.setItem('stackguard_user', JSON.stringify({ email }));
    return { email };
  },
  signUp: async (email:string, password:string) => {
    if (!email || password.length < 6) throw new Error('Invalid credentials');
    if (typeof window !== 'undefined') localStorage.setItem('stackguard_user', JSON.stringify({ email }));
    return { email };
  },
  signOut: () => { if (typeof window !== 'undefined') { localStorage.removeItem('stackguard_user'); localStorage.removeItem('stackguard_config_key'); } },
  getUser: () => { if (typeof window === 'undefined') return null; try { return JSON.parse(localStorage.getItem('stackguard_user')||'null'); } catch { return null } },
  setConfigKey: (k:string) => { if (typeof window !== 'undefined') localStorage.setItem('stackguard_config_key', k); },
  getConfigKey: () => typeof window !== 'undefined' ? localStorage.getItem('stackguard_config_key') : null,
  clearConfigKey: () => { if (typeof window !== 'undefined') localStorage.removeItem('stackguard_config_key'); },
};
