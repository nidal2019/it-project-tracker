// Mock data for Kostal Solar Portal

export const mockStats = {
  registeredSystems: '340,000 +',
  co2Savings: '1,300 kt',
  energyGeneration: '8,902 GWh'
};

export const mockUser = {
  id: 'user123',
  email: 'demo@example.com',
  name: 'Demo User',
  registrationDate: '2024-01-15',
  systems: [
    {
      id: 'system1',
      name: 'Home Solar System',
      capacity: '8.5 kW',
      currentOutput: '3.2 kW',
      totalGeneration: '45.7 MWh',
      co2Saved: '23.4 t'
    }
  ]
};

export const mockLanguages = [
  { code: 'DE', name: 'Deutsch' },
  { code: 'EN', name: 'English' },
  { code: 'FR', name: 'Français' },
  { code: 'ES', name: 'Español' },
  { code: 'IT', name: 'Italiano' }
];

export const mockFooterLinks = [
  { text: 'Datenschutzerklärung', url: '/privacy' },
  { text: 'Nutzungsbedingungen', url: '/terms' },
  { text: 'Impressum', url: '/impressum' },
  { text: 'Haftungsausschluss', url: '/disclaimer' }
];

// Mock authentication functions (frontend-only simulation)
export const mockAuth = {
  login: (email, password) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (email === 'demo@example.com' && password === 'password') {
          localStorage.setItem('kostal_user', JSON.stringify(mockUser));
          resolve({ success: true, user: mockUser });
        } else {
          resolve({ success: false, error: 'Invalid credentials' });
        }
      }, 1000);
    });
  },
  
  register: (userData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newUser = { ...mockUser, ...userData, id: Math.random().toString(36) };
        localStorage.setItem('kostal_user', JSON.stringify(newUser));
        resolve({ success: true, user: newUser });
      }, 1500);
    });
  },
  
  logout: () => {
    localStorage.removeItem('kostal_user');
    return Promise.resolve({ success: true });
  },
  
  getCurrentUser: () => {
    const user = localStorage.getItem('kostal_user');
    return user ? JSON.parse(user) : null;
  }
};