// Data-driven unit conversion engine. Adding a unit or a whole category
// means adding data below - no new components or conversion code.
import { capitalize, formatSmart } from '../format.js';
import { fail, readNumber } from './shared.js';

// Linear categories: every unit has `factor` = how many BASE units it equals.
// Temperature is not linear, so it defines toBase / fromBase functions instead.

const linear = (id, name, symbol, factor) => ({ id, name, symbol, factor });

export const UNIT_CATEGORIES = [
  {
    id: 'length',
    label: 'Length',
    base: 'metre',
    allowNegative: false,
    defaultFrom: 'm',
    defaultTo: 'km',
    units: [
      linear('mm', 'Millimetres', 'mm', 0.001),
      linear('cm', 'Centimetres', 'cm', 0.01),
      linear('m', 'Metres', 'm', 1),
      linear('km', 'Kilometres', 'km', 1000),
      linear('in', 'Inches', 'in', 0.0254),
      linear('ft', 'Feet', 'ft', 0.3048),
      linear('yd', 'Yards', 'yd', 0.9144),
      linear('mi', 'Miles', 'mi', 1609.344),
      linear('nmi', 'Nautical miles', 'nmi', 1852),
    ],
  },
  {
    id: 'weight',
    label: 'Weight',
    base: 'kilogram',
    allowNegative: false,
    defaultFrom: 'kg',
    defaultTo: 'lb',
    units: [
      linear('mg', 'Milligrams', 'mg', 0.000001),
      linear('g', 'Grams', 'g', 0.001),
      linear('kg', 'Kilograms', 'kg', 1),
      linear('t', 'Metric tonnes', 't', 1000),
      linear('oz', 'Ounces', 'oz', 0.028349523125),
      linear('lb', 'Pounds', 'lb', 0.45359237),
      linear('st', 'Stone', 'st', 6.35029318),
      linear('ton-us', 'US tons (short tons)', 'US ton', 907.18474),
    ],
  },
  {
    id: 'temperature',
    label: 'Temperature',
    base: 'kelvin',
    allowNegative: true,
    defaultFrom: 'c',
    defaultTo: 'f',
    units: [
      { id: 'c', name: 'Celsius', symbol: '°C', toBase: (v) => v + 273.15, fromBase: (k) => k - 273.15 },
      { id: 'f', name: 'Fahrenheit', symbol: '°F', toBase: (v) => ((v - 32) * 5) / 9 + 273.15, fromBase: (k) => ((k - 273.15) * 9) / 5 + 32 },
      { id: 'k', name: 'Kelvin', symbol: 'K', toBase: (v) => v, fromBase: (k) => k },
    ],
  },
  {
    id: 'area',
    label: 'Area',
    base: 'square metre',
    allowNegative: false,
    defaultFrom: 'm2',
    defaultTo: 'ft2',
    units: [
      linear('mm2', 'Square millimetres', 'mm²', 0.000001),
      linear('cm2', 'Square centimetres', 'cm²', 0.0001),
      linear('m2', 'Square metres', 'm²', 1),
      linear('ha', 'Hectares', 'ha', 10000),
      linear('km2', 'Square kilometres', 'km²', 1_000_000),
      linear('in2', 'Square inches', 'in²', 0.00064516),
      linear('ft2', 'Square feet', 'ft²', 0.09290304),
      linear('yd2', 'Square yards', 'yd²', 0.83612736),
      linear('ac', 'Acres', 'ac', 4046.8564224),
      linear('mi2', 'Square miles', 'mi²', 2_589_988.110336),
    ],
  },
  {
    id: 'volume',
    label: 'Volume',
    base: 'litre',
    allowNegative: false,
    defaultFrom: 'l',
    defaultTo: 'gal-us',
    units: [
      linear('ml', 'Millilitres', 'mL', 0.001),
      linear('l', 'Litres', 'L', 1),
      linear('m3', 'Cubic metres', 'm³', 1000),
      linear('tsp', 'Teaspoons (US)', 'tsp', 0.00492892159375),
      linear('tbsp', 'Tablespoons (US)', 'tbsp', 0.01478676478125),
      linear('floz', 'Fluid ounces (US)', 'fl oz', 0.0295735295625),
      linear('cup', 'Cups (US)', 'cup', 0.2365882365),
      linear('pt-us', 'Pints (US)', 'pt', 0.473176473),
      linear('qt-us', 'Quarts (US)', 'qt', 0.946352946),
      linear('gal-us', 'Gallons (US)', 'gal (US)', 3.785411784),
      linear('gal-uk', 'Gallons (UK)', 'gal (UK)', 4.54609),
    ],
  },
  {
    id: 'speed',
    label: 'Speed',
    base: 'metre per second',
    allowNegative: true,
    defaultFrom: 'kmh',
    defaultTo: 'mph',
    units: [
      linear('ms', 'Metres per second', 'm/s', 1),
      linear('kmh', 'Kilometres per hour', 'km/h', 1000 / 3600),
      linear('mph', 'Miles per hour', 'mph', 0.44704),
      linear('kn', 'Knots', 'kn', 1852 / 3600),
      linear('fts', 'Feet per second', 'ft/s', 0.3048),
    ],
  },
  {
    id: 'data',
    label: 'Data storage',
    base: 'byte',
    allowNegative: false,
    defaultFrom: 'mb',
    defaultTo: 'gb',
    note: 'KB, MB, GB, TB and PB use decimal (1,000-based) units, as used by drive makers and networks. KiB, MiB, GiB and TiB use binary (1,024-based) units, as used by many operating systems.',
    units: [
      linear('bit', 'Bits', 'bit', 1 / 8),
      linear('b', 'Bytes', 'B', 1),
      linear('kb', 'Kilobytes (1,000 B)', 'KB', 1e3),
      linear('mb', 'Megabytes (1,000² B)', 'MB', 1e6),
      linear('gb', 'Gigabytes (1,000³ B)', 'GB', 1e9),
      linear('tb', 'Terabytes (1,000⁴ B)', 'TB', 1e12),
      linear('pb', 'Petabytes (1,000⁵ B)', 'PB', 1e15),
      linear('kib', 'Kibibytes (1,024 B)', 'KiB', 1024),
      linear('mib', 'Mebibytes (1,024² B)', 'MiB', 1024 ** 2),
      linear('gib', 'Gibibytes (1,024³ B)', 'GiB', 1024 ** 3),
      linear('tib', 'Tebibytes (1,024⁴ B)', 'TiB', 1024 ** 4),
    ],
  },
];

export function getCategory(categoryId) {
  return UNIT_CATEGORIES.find((c) => c.id === categoryId) || null;
}

export function getUnit(categoryId, unitId) {
  const category = getCategory(categoryId);
  return category ? category.units.find((u) => u.id === unitId) || null : null;
}

function toBase(unit, value) {
  return unit.toBase ? unit.toBase(value) : value * unit.factor;
}

function fromBase(unit, baseValue) {
  return unit.fromBase ? unit.fromBase(baseValue) : baseValue / unit.factor;
}

/** Convert a plain number between two units of one category. Returns null for unknown ids. */
export function convertValue(categoryId, fromId, toId, value) {
  const from = getUnit(categoryId, fromId);
  const to = getUnit(categoryId, toId);
  if (!from || !to || !Number.isFinite(value)) return null;
  const result = fromBase(to, toBase(from, value));
  return Number.isFinite(result) ? result : null;
}

/**
 * Validated conversion used by the UI.
 * @param {{ category: string, from: string, to: string, value: string }} input
 */
export function convertUnits({ category, from, to, value }) {
  const cat = getCategory(category);
  if (!cat) return fail({ form: 'Please choose a valid category.' });
  const fromUnit = getUnit(category, from);
  const toUnit = getUnit(category, to);
  if (!fromUnit) return fail({ from: 'Please choose a valid unit to convert from.' });
  if (!toUnit) return fail({ to: 'Please choose a valid unit to convert to.' });

  const label = `${cat.label.toLowerCase()} value`;
  const parsed = readNumber(value, { label, min: cat.allowNegative ? undefined : 0 });
  if (parsed.error) {
    const message = parsed.error.includes('cannot be negative')
      ? `${capitalize(cat.label.toLowerCase())} cannot be negative. Please enter zero or a positive number.`
      : parsed.error;
    return fail({ value: message });
  }

  if (cat.id === 'temperature' && toBase(fromUnit, parsed.value) < -1e-9) {
    return fail({ value: 'That temperature is below absolute zero. Please enter a higher value.' });
  }

  const result = convertValue(category, from, to, parsed.value);
  if (result === null) return fail({ value: 'That value is too large to convert. Please enter a smaller number.' });

  // Full list of the same value in every unit of the category.
  const all = cat.units.map((unit) => ({
    id: unit.id,
    name: unit.name,
    symbol: unit.symbol,
    value: convertValue(category, from, unit.id, parsed.value),
  }));

  return {
    ok: true,
    category,
    from: fromUnit,
    to: toUnit,
    input: parsed.value,
    result,
    display: formatSmart(result),
    inputDisplay: formatSmart(parsed.value),
    sameUnit: from === to,
    all,
  };
}

/** Quick-pick conversions shown under the converter. */
export const POPULAR_CONVERSIONS = [
  { category: 'length', from: 'm', to: 'km', label: 'Meters to kilometers' },
  { category: 'weight', from: 'kg', to: 'lb', label: 'Kilograms to pounds' },
  { category: 'temperature', from: 'c', to: 'f', label: 'Celsius to Fahrenheit' },
  { category: 'data', from: 'mb', to: 'gb', label: 'MB to GB' },
  { category: 'length', from: 'cm', to: 'in', label: 'Centimeters to inches' },
  { category: 'speed', from: 'kmh', to: 'mph', label: 'km/h to mph' },
];
