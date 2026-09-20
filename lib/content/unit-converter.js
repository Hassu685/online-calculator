const content = {
  slug: 'unit-converter',
  name: 'Unit Converter',
  category: 'converters',
  icon: 'ArrowLeftRight',
  shortDescription: 'Convert length, weight, temperature, area, volume, speed and data storage units.',
  seo: {
    title: 'Unit Converter — Convert Units Online',
    description:
      'Use our unit converter to convert length, weight, temperature, area, volume, speed and data units, such as kg to pounds and Celsius to Fahrenheit.',
    keywords: [
      'unit converter', 'unit conversion', 'unit converter online', 'measurement converter', 'conversion calculator',
      'length converter', 'weight converter', 'temperature converter', 'area converter', 'volume converter',
      'speed converter', 'data storage converter', 'meters to kilometers', 'kg to pounds', 'celsius to fahrenheit',
    ],
  },
  intro:
    'Choose a category, pick the units to convert between and enter a value. The result updates when you select Convert, and the same value is also shown in every other unit of that category.',
  formula: {
    items: [
      { label: 'Most units', expression: 'Result = Value × (Factor of “from” unit ÷ Factor of “to” unit)' },
      { label: 'Celsius to Fahrenheit', expression: '°F = °C × 9 ÷ 5 + 32' },
      { label: 'Fahrenheit to Celsius', expression: '°C = (°F − 32) × 5 ÷ 9' },
      { label: 'Celsius to Kelvin', expression: 'K = °C + 273.15' },
    ],
    note: 'Every unit is defined relative to one base unit per category (metre, kilogram, square metre, litre, metre per second and byte), so any unit can be converted to any other. Temperature uses its own formulas because the scales do not share a zero point.',
  },
  howTo: {
    steps: [
      'Choose a category: length, weight, temperature, area, volume, speed or data storage.',
      'Pick the unit you are converting from and the unit you want.',
      'Enter the value and select Convert. Use the swap button to reverse the two units.',
      'Open “Show in all units” to see the same value in every unit of the category.',
    ],
    outro:
      'Results show up to 10 significant digits, and very large or very small values switch to scientific notation. The [BMI Calculator](/calculators/bmi-calculator) accepts kilograms, pounds, centimetres and feet directly, so you do not need to convert first.',
  },
  example: {
    title: 'Worked examples',
    lines: [
      '**1,500 meters to kilometers:** 1,500 ÷ 1,000 = 1.5 km.',
      '**70 kilograms to pounds:** 70 × 2.20462 = 154.32 lb.',
      '**25 °C to Fahrenheit:** 25 × 9 ÷ 5 + 32 = 77 °F.',
      '**2,500 MB to GB:** 2,500 ÷ 1,000 = 2.5 GB.',
    ],
  },
  extraSections: [
    {
      id: 'length',
      heading: 'Length conversions',
      paragraphs: ['Length units cover the metric system (millimetres to kilometres) and the imperial units used in the US and UK (inches, feet, yards and miles).'],
      table: {
        caption: 'Common length conversions',
        headers: ['From', 'To'],
        rows: [
          ['1 meter', '0.001 kilometers, or 3.28084 feet'],
          ['1 kilometer', '0.621371 miles'],
          ['1 mile', '1.609344 kilometers'],
          ['1 inch', '2.54 centimeters'],
        ],
      },
    },
    {
      id: 'weight',
      heading: 'Weight conversions',
      paragraphs: ['Weight here means mass. You can convert between grams and kilograms, and pounds, ounces and stone.'],
      table: {
        caption: 'Common weight conversions',
        headers: ['From', 'To'],
        rows: [
          ['1 kilogram', '2.20462 pounds'],
          ['1 pound', '0.453592 kilograms, or 16 ounces'],
          ['1 ounce', '28.3495 grams'],
          ['1 stone', '6.35029 kilograms, or 14 pounds'],
        ],
      },
    },
    {
      id: 'temperature',
      heading: 'Temperature conversions',
      paragraphs: ['Celsius, Fahrenheit and Kelvin do not share a zero point, so they need formulas rather than a single factor. Values below absolute zero are not accepted.'],
      table: {
        caption: 'Common temperature conversions',
        headers: ['Celsius', 'Fahrenheit'],
        rows: [
          ['−40 °C', '−40 °F'],
          ['0 °C', '32 °F (water freezes)'],
          ['37 °C', '98.6 °F (typical body temperature)'],
          ['100 °C', '212 °F (water boils at sea level)'],
        ],
      },
    },
    {
      id: 'area',
      heading: 'Area conversions',
      paragraphs: ['Area units include square metres, hectares, acres and square feet, which are useful for property, land and building measurements.'],
      table: {
        caption: 'Common area conversions',
        headers: ['From', 'To'],
        rows: [
          ['1 hectare', '10,000 square meters'],
          ['1 acre', '4,046.86 square meters'],
          ['1 square meter', '10.7639 square feet'],
          ['1 square mile', '640 acres'],
        ],
      },
    },
    {
      id: 'volume',
      heading: 'Volume conversions',
      paragraphs: ['Volume covers litres and millilitres alongside US cooking and fuel units. US and UK gallons are different sizes, so both are listed separately.'],
      table: {
        caption: 'Common volume conversions',
        headers: ['From', 'To'],
        rows: [
          ['1 liter', '0.264172 US gallons'],
          ['1 US gallon', '3.78541 liters'],
          ['1 UK gallon', '4.54609 liters'],
          ['1 US cup', '236.588 milliliters'],
        ],
      },
    },
    {
      id: 'speed',
      heading: 'Speed conversions',
      paragraphs: ['Speed converts between metres per second, kilometres per hour, miles per hour, knots and feet per second.'],
      table: {
        caption: 'Common speed conversions',
        headers: ['From', 'To'],
        rows: [
          ['1 meter per second', '3.6 kilometers per hour'],
          ['100 kilometers per hour', '62.1371 miles per hour'],
          ['1 knot', '1.852 kilometers per hour'],
          ['60 miles per hour', '96.5606 kilometers per hour'],
        ],
      },
    },
    {
      id: 'data-storage',
      heading: 'Data storage conversions',
      paragraphs: [
        'Storage sizes come in two systems. Decimal units (KB, MB, GB, TB) are based on 1,000 and are used by drive makers and network providers. Binary units (KiB, MiB, GiB, TiB) are based on 1,024 and are used by many operating systems. That difference is why a “1 TB” drive appears smaller in some operating systems.',
      ],
      table: {
        caption: 'Common data storage conversions',
        headers: ['From', 'To'],
        rows: [
          ['1 gigabyte (GB)', '1,000 megabytes (MB)'],
          ['1 gibibyte (GiB)', '1,024 mebibytes (MiB)'],
          ['1 byte', '8 bits'],
          ['1 terabyte (TB)', '931.323 gibibytes (GiB)'],
        ],
      },
    },
  ],
  faqs: [
    {
      q: 'How do I convert kilograms to pounds?',
      a: 'Multiply the number of kilograms by 2.20462. For example, 10 kg × 2.20462 = 22.0462 lb. To go the other way, divide pounds by 2.20462.',
    },
    {
      q: 'How do I convert Celsius to Fahrenheit?',
      a: 'Multiply by 9, divide by 5 and add 32. For example, 20 °C × 9 ÷ 5 + 32 = 68 °F.',
    },
    {
      q: 'How many MB are in a GB?',
      a: 'With decimal units, 1 GB is 1,000 MB. With binary units, 1 GiB is 1,024 MiB. This converter lists both so you can choose the one that matches your source.',
    },
    {
      q: 'Are US and UK gallons the same?',
      a: 'No. A US gallon is about 3.785 litres and a UK (imperial) gallon is about 4.546 litres. Choose the gallon that matches where the measurement comes from.',
    },
    {
      q: 'How accurate is the converter?',
      a: 'It uses the exact international definitions for units such as the inch, pound and mile. Results are shown to up to 10 significant digits.',
    },
  ],
  related: [
    { slug: 'bmi-calculator', blurb: 'Calculate BMI in kilograms and centimetres, or pounds and feet.' },
    { slug: 'percentage-calculator', blurb: 'Find percentage changes between two measurements.' },
  ],
};

export default content;
