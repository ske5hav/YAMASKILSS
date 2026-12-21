
// ==========================================
// GARMENT PRODUCTION OPERATOR SKILL LEVELS
// ==========================================

export const LEVELS = ['I', 'L', 'U', 'O'];

// ==========================================
// ILUO SKILL LEVEL CONFIGURATION
// ==========================================

export const ILUO = {
  I: {
    label: 'Instructor Required',
    color: '#b91c1c',
    bg: '#fee2e2',
  },

  L: {
    label: 'Learning',
    color: '#b45309',
    bg: '#fef3c7',
  },

  U: {
    label: 'Independent Operator',
    color: '#0369a1',
    bg: '#e0f2fe',
  },

  O: {
    label: 'Trainer / Expert',
    color: '#15803d',
    bg: '#dcfce7',
  },
};

// ==========================================
// MINIMUM SKILL ASSESSMENT SCORE THRESHOLDS
// ==========================================

export const THRESHOLDS = {
  L: 40,
  U: 65,
  O: 85,
};

// ==========================================
// DEFAULT SCORE WHEN MATRIX CELL IS CLICKED
// ==========================================

export const LEVEL_SCORE = {
  I: 20,
  L: 52,
  U: 75,
  O: 92,
};

// ==========================================
// GARMENT PRODUCTION TAKT TIME
// ==========================================

// Available production time: 27,000 seconds per shift
// Production demand: 300 garments per shift

export const TAKT = {
  available: 27000,
  demand: 300,
};

// ==========================================
// LOCAL STORAGE KEYS
// ==========================================

export const KEYS = {
  users: 'yamaskills_users',
  session: 'yamaskills_session',
  data: 'yamaskills_data',
};
