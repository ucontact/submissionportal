export type Country = 'Belize' | 'Barbados';

export interface LeadProfile {
  country: Country;
  name: string;
  title: string;
}

export interface AgentProfile {
  country: Country;
  team: string;
  name: string;
}

export const LEADS: LeadProfile[] = [
  { country: 'Belize', name: 'Sonya Sho', title: 'Collection Manager' },
  { country: 'Belize', name: 'Ethan Rodriguez', title: 'CSS Manager' },
  { country: 'Belize', name: 'Jasmine Williams', title: 'CSS Lead' },
  { country: 'Belize', name: 'Udielmar Briceno', title: 'CSS Lead' },
  { country: 'Belize', name: 'Natalie Lino', title: 'CRA Lead' },
  { country: 'Belize', name: 'Limayri Gomez', title: 'TCSA Lead' },
  { country: 'Belize', name: 'Keisha Cummings', title: 'Court Lead' },
  { country: 'Belize', name: 'Merline Tillett', title: 'QA Lead' },
  { country: 'Belize', name: 'Nicole Mckay', title: 'Underwriting Lead' },
  { country: 'Belize', name: 'Yasira Ortega', title: 'DTR Lead' },
  { country: 'Barbados', name: 'Rusanda Hinds', title: 'Collection Lead' },
  { country: 'Barbados', name: 'Teejah Kirton', title: 'Branch Manager' },
  { country: 'Barbados', name: 'Terencia Farley', title: 'Branch Lead' },
];

const group = (country: Country, team: string, names: string[]): AgentProfile[] =>
  names.map((name) => ({ country, team, name }));

// Keep the agent roster in this file so periodic staffing changes are easy to maintain.
export const AGENTS: AgentProfile[] = [
  ...group('Barbados', 'CSS', ['Shereya Jackman', 'Nina Yearwood', 'Tashana Dacosta']),
  ...group('Barbados', 'CRA', ['Nakita Armstrong', 'Shevonne Lewis', 'Eboni Proverbs']),
  ...group('Barbados', 'TCSA', ['Lisa Springer']),
  ...group('Belize', 'CSS', [
    'Kenisha Jex (SR)', 'Marie Palacio (SR)', 'Elisa Shaw (SR)', 'Kamisha Harris (SR)',
    'Rossanni Ramirez (SR)', 'Victor Pech (SR)', 'Walter Pineda (SR)', 'Kristy Rowland',
    'Tristen Middleton', 'Kristen Gillett (SR)', 'Porsha Neal (SR)', 'Anigi Conorquie',
    'Jaylyn Gray', 'Kofi Beeks', 'Silverio Cabanas (SR)', 'Doris Suazo',
    'Maria Gonzales', 'Perla Aguilar',
  ]),
  ...group('Belize', 'CRA', [
    'Randy Gladden', 'Kristina McCulloch', 'Shahira Sutherland', 'Shanda Matute',
    'Jocelyn Reyes', 'Lawrence Lira (NH)', 'Joseph Carnegie', 'Tanisha Williams (NH)',
    'Afeni Pollard', 'Jayme Palacio', 'Faith Flowers (NH)', 'Jeanne Pacay (NH)',
    'Deshawn Moses (NH)',
  ]),
  ...group('Belize', 'TCSA', [
    'Erin Montero', 'Tanisha Kelly', 'Iria Garbutt', 'Jayendy Fuentes', 'Nicole Frazer',
    'Aisha Buller', 'Kristy Cabrera', 'Anika Rash', 'Desceri Choco',
  ]),
  ...group('Belize', 'Court', ['Michael Zuniga (NH)', 'Ryan Lucas (PS)', 'Abigail Moro', 'Monique Simpson']),
  ...group('Belize', 'QA', ['Shawnda King', 'Breanna Baggott', 'Kenysha Stanford']),
  ...group('Belize', 'Underwriting', [
    'Sharon Ayala (NH)', 'Luis Garcia (NH)', 'Leslyn Lopez', 'Mikey Bethran (PM)',
    'Edrei Sosa', 'Ana Pineda [BBD]', 'Amara Garcia [BBD]',
  ]),
  ...group('Belize', 'DTR', ['Marsha Roca', 'Kelsie Neal']),
];

export const COUNTRIES: Country[] = ['Belize', 'Barbados'];

