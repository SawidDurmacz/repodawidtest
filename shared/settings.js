// Ustawienia pokoju (zmienia je host w lobby). Jedno źródło prawdy: wartości domyślne,
// zakresy i polskie etykiety – lobby renderuje formularz wprost z SETTINGS_SCHEMA.

import { ROLE_IDS, ROLES } from './roles.js';

export const SETTINGS_SCHEMA = [
  { key: 'sabCount',          group: 'Role',      label: 'Liczba sabotażystów',            type: 'enum', options: [[0, 'Auto'], [1, '1'], [2, '2'], [3, '3']] },
  { key: 'neutralChance',     group: 'Role',      label: 'Szansa na samotnika',            type: 'enum', options: [[0, 'Nigdy'], [50, '50%'], [100, 'Zawsze']] },
  { key: 'specialRoles',      group: 'Role',      label: 'Role specjalne załogi',          type: 'enum', options: [['all', 'Dużo'], ['some', 'Połowa'], ['none', 'Brak']] },
  { key: 'killCooldown',      group: 'Rozgrywka', label: 'Przerwa między atakami',         type: 'int',  min: 10, max: 60, step: 5, unit: 's' },
  { key: 'killRange',         group: 'Rozgrywka', label: 'Zasięg ataku',                   type: 'enum', options: [['short', 'Krótki'], ['normal', 'Średni'], ['long', 'Długi']] },
  { key: 'playerSpeed',       group: 'Rozgrywka', label: 'Szybkość graczy',                type: 'float', min: 0.75, max: 1.5, step: 0.25, unit: 'x' },
  { key: 'crewVision',        group: 'Rozgrywka', label: 'Wzrok załogi',                   type: 'float', min: 0.5, max: 1.5, step: 0.25, unit: 'x' },
  { key: 'sabVision',         group: 'Rozgrywka', label: 'Wzrok sabotażystów',             type: 'float', min: 0.5, max: 1.5, step: 0.25, unit: 'x' },
  { key: 'taskCount',         group: 'Rozgrywka', label: 'Zadań na gracza',                type: 'int',  min: 2, max: 8, step: 1 },
  { key: 'taskBar',           group: 'Rozgrywka', label: 'Pasek zadań odświeża się',       type: 'enum', options: [['always', 'Na bieżąco'], ['meetings', 'Na zebraniach']] },
  { key: 'discussionTime',    group: 'Zebrania',  label: 'Czas rozmowy',                   type: 'int',  min: 15, max: 120, step: 15, unit: 's' },
  { key: 'votingTime',        group: 'Zebrania',  label: 'Czas głosowania',                type: 'int',  min: 15, max: 180, step: 15, unit: 's' },
  { key: 'emergencyMeetings', group: 'Zebrania',  label: 'Alarmów na gracza',              type: 'int',  min: 0, max: 3, step: 1 },
  { key: 'emergencyCooldown', group: 'Zebrania',  label: 'Blokada syreny po zebraniu',     type: 'int',  min: 0, max: 60, step: 5, unit: 's' },
  { key: 'anonymousVotes',    group: 'Zebrania',  label: 'Tajne głosowanie',               type: 'bool' },
  { key: 'confirmEjects',     group: 'Zebrania',  label: 'Pokaż drużynę wyrzuconego',      type: 'bool' },
  { key: 'lobbyVoice',        group: 'Głos',      label: 'Rozmowa głosowa w lobby',        type: 'bool' },
];

export const DEFAULT_SETTINGS = {
  sabCount: 0,
  neutralChance: 50,
  specialRoles: 'all',
  killCooldown: 25,
  killRange: 'normal',
  playerSpeed: 1.0,
  crewVision: 1.0,
  sabVision: 1.0,
  taskCount: 5,
  taskBar: 'always',
  discussionTime: 30,
  votingTime: 60,
  emergencyMeetings: 1,
  emergencyCooldown: 15,
  anonymousVotes: false,
  confirmEjects: true,
  lobbyVoice: true,
  /** Które role biorą udział w losowaniu. Polarnik i Sabotażysta są zawsze włączone. */
  roles: Object.fromEntries(ROLE_IDS.map((id) => [id, true])),
};

/** Ile sabotażystów przy ustawieniu „Auto". */
export function autoSabCount(playerCount) {
  if (playerCount >= 7) return 2;
  return 1;
}

/** Najwyższa dozwolona liczba sabotażystów (żeby gra nie skończyła się od razu). */
export function maxSabCount(playerCount) {
  if (playerCount >= 9) return 3;
  if (playerCount >= 7) return 2;
  return 1;
}

/**
 * Zwraca NOWY obiekt ustawień: `current` z nałożonym `patch`, po walidacji.
 * Nieznane klucze i błędne wartości są ignorowane (zostaje wartość z `current`).
 */
export function sanitizeSettings(patch, current = DEFAULT_SETTINGS) {
  const out = { ...current, roles: { ...current.roles } };
  if (!patch || typeof patch !== 'object') return out;
  for (const def of SETTINGS_SCHEMA) {
    if (!(def.key in patch)) continue;
    const v = patch[def.key];
    if (def.type === 'bool') {
      if (typeof v === 'boolean') out[def.key] = v;
    } else if (def.type === 'enum') {
      if (def.options.some(([val]) => val === v)) out[def.key] = v;
    } else if (def.type === 'int' || def.type === 'float') {
      if (typeof v !== 'number' || !Number.isFinite(v)) continue;
      let n = Math.min(def.max, Math.max(def.min, v));
      n = def.min + Math.round((n - def.min) / def.step) * def.step;
      out[def.key] = def.type === 'int' ? Math.round(n) : Math.round(n * 100) / 100;
    }
  }
  if (patch.roles && typeof patch.roles === 'object') {
    for (const id of ROLE_IDS) {
      if (typeof patch.roles[id] === 'boolean') out.roles[id] = patch.roles[id];
    }
  }
  // Role bazowe zawsze włączone.
  out.roles.polarnik = true;
  out.roles.sabotazysta = true;
  return out;
}

export { ROLES };
