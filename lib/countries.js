// Country dial codes for the contact form's phone field. Most-used markets first, then A–Z.
const LIST = [
  ['PK', 'Pakistan', '+92'], ['GB', 'United Kingdom', '+44'], ['AE', 'United Arab Emirates', '+971'], ['SA', 'Saudi Arabia', '+966'], ['US', 'United States', '+1'],
  ['AF', 'Afghanistan', '+93'], ['AU', 'Australia', '+61'], ['AT', 'Austria', '+43'], ['BH', 'Bahrain', '+973'], ['BD', 'Bangladesh', '+880'],
  ['BE', 'Belgium', '+32'], ['BR', 'Brazil', '+55'], ['CA', 'Canada', '+1'], ['CN', 'China', '+86'], ['DK', 'Denmark', '+45'],
  ['EG', 'Egypt', '+20'], ['FI', 'Finland', '+358'], ['FR', 'France', '+33'], ['DE', 'Germany', '+49'], ['GR', 'Greece', '+30'],
  ['HK', 'Hong Kong', '+852'], ['IN', 'India', '+91'], ['ID', 'Indonesia', '+62'], ['IQ', 'Iraq', '+964'], ['IE', 'Ireland', '+353'],
  ['IT', 'Italy', '+39'], ['JP', 'Japan', '+81'], ['JO', 'Jordan', '+962'], ['KE', 'Kenya', '+254'], ['KW', 'Kuwait', '+965'],
  ['LB', 'Lebanon', '+961'], ['MY', 'Malaysia', '+60'], ['MV', 'Maldives', '+960'], ['MU', 'Mauritius', '+230'], ['MX', 'Mexico', '+52'],
  ['MA', 'Morocco', '+212'], ['NP', 'Nepal', '+977'], ['NL', 'Netherlands', '+31'], ['NZ', 'New Zealand', '+64'], ['NG', 'Nigeria', '+234'],
  ['NO', 'Norway', '+47'], ['OM', 'Oman', '+968'], ['PH', 'Philippines', '+63'], ['PL', 'Poland', '+48'], ['PT', 'Portugal', '+351'],
  ['QA', 'Qatar', '+974'], ['RO', 'Romania', '+40'], ['SG', 'Singapore', '+65'], ['ZA', 'South Africa', '+27'], ['KR', 'South Korea', '+82'],
  ['ES', 'Spain', '+34'], ['LK', 'Sri Lanka', '+94'], ['SE', 'Sweden', '+46'], ['CH', 'Switzerland', '+41'], ['TH', 'Thailand', '+66'],
  ['TR', 'Turkey', '+90'], ['UA', 'Ukraine', '+380'],
];

const flag = (iso) => String.fromCodePoint(...[...iso].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65));

export const COUNTRIES = LIST.map(([iso, name, dial]) => ({ iso, name, dial, flag: flag(iso) }));

// Best guess of the visitor's country from their time zone (falls back to Pakistan).
const TZ = {
  'Asia/Karachi': 'PK', 'Europe/London': 'GB', 'Asia/Dubai': 'AE', 'Asia/Riyadh': 'SA', 'Asia/Qatar': 'QA', 'Asia/Bahrain': 'BH',
  'Asia/Kuwait': 'KW', 'Asia/Muscat': 'OM', 'Indian/Mauritius': 'MU', 'Asia/Kuala_Lumpur': 'MY', 'Asia/Kolkata': 'IN', 'Asia/Dhaka': 'BD',
  'Europe/Dublin': 'IE', 'Europe/Berlin': 'DE', 'Europe/Paris': 'FR', 'Europe/Amsterdam': 'NL', 'Europe/Stockholm': 'SE', 'Europe/Oslo': 'NO',
  'America/Toronto': 'CA', 'America/Vancouver': 'CA', 'Asia/Singapore': 'SG', 'Africa/Johannesburg': 'ZA', 'Africa/Casablanca': 'MA',
};
export function guessCountry() {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (TZ[tz]) return TZ[tz];
    if (tz.startsWith('America/')) return 'US';
    if (tz.startsWith('Australia/')) return 'AU';
  } catch {}
  return 'PK';
}
