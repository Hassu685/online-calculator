const content = {
  slug: 'bmi-calculator',
  name: 'BMI Calculator',
  category: 'health',
  icon: 'HeartPulse',
  shortDescription: 'Calculate body mass index from height and weight in metric or imperial units.',
  seo: {
    title: 'BMI Calculator — Calculate Your Body Mass Index',
    description:
      'Use our BMI calculator to work out your body mass index from height and weight in kg, cm, lb or ft and inches, and see which adult BMI range it falls in.',
    keywords: [
      'BMI calculator', 'BMI calculator online', 'calculate BMI', 'BMI calculation', 'body mass index calculator',
      'how to calculate BMI', 'BMI calculator for adults', 'BMI calculator kg cm', 'what is my BMI', 'BMI formula',
    ],
  },
  intro:
    'Enter your height and weight in the units you prefer to see your body mass index (BMI) and the adult range it falls in. It supports centimetres or feet and inches, and kilograms or pounds.',
  notice: {
    title: 'For information only',
    text: 'This BMI calculator is for general information and does not provide a medical diagnosis or professional medical advice. BMI does not measure body fat and does not apply in the same way to children, teenagers, pregnant women or people with a lot of muscle. Talk to a doctor or qualified health professional about your health.',
  },
  formula: {
    items: [
      { label: 'Metric', expression: 'BMI = Weight (kg) ÷ Height (m)²' },
      { label: 'Imperial', expression: 'BMI = 703 × Weight (lb) ÷ Height (in)²' },
    ],
    note: 'The calculator converts your entries to kilograms and metres first, so both unit systems give the same result. BMI is shown to one decimal place.',
  },
  howTo: {
    steps: [
      'Choose your height unit: centimetres, or feet and inches.',
      'Enter your height.',
      'Choose your weight unit: kilograms or pounds, then enter your weight.',
      'Select Calculate to see your BMI, the range it falls in and the weight range that matches a BMI of 18.5 to 24.9 at your height.',
    ],
    outro:
      'Need to change units before you start? The [Unit Converter](/calculators/unit-converter) converts kilograms to pounds and centimetres to inches.',
  },
  example: {
    title: 'Worked example',
    lines: [
      'A person who is **175 cm** tall and weighs **70 kg**:',
      'Height in metres = 1.75, and 1.75² = 3.0625.',
      'BMI = 70 ÷ 3.0625 = **22.9**, which falls in the healthy weight range for adults.',
    ],
  },
  extraSections: [
    {
      id: 'bmi-categories',
      heading: 'Adult BMI categories',
      paragraphs: [
        'These ranges follow the World Health Organization’s classification for adults aged 20 and over. They are general population categories, not a personal health verdict.',
      ],
      table: {
        caption: 'Adult BMI ranges',
        headers: ['BMI', 'Category'],
        rows: [
          ['Below 18.5', 'Underweight'],
          ['18.5 – 24.9', 'Healthy weight'],
          ['25.0 – 29.9', 'Overweight'],
          ['30.0 – 34.9', 'Obesity (class 1)'],
          ['35.0 – 39.9', 'Obesity (class 2)'],
          ['40.0 and above', 'Obesity (class 3)'],
        ],
      },
    },
  ],
  faqs: [
    {
      q: 'How do I calculate BMI?',
      a: 'Divide your weight in kilograms by your height in metres squared. For pounds and inches, multiply weight in pounds by 703 and divide by height in inches squared. The calculator does this automatically in either unit system.',
    },
    {
      q: 'What is a healthy BMI for adults?',
      a: 'For adults, a BMI from 18.5 to 24.9 is classed as a healthy weight range. Below that is underweight, and 25 or above is overweight or obese.',
    },
    {
      q: 'Is BMI accurate for everyone?',
      a: 'No. BMI uses only height and weight, so it can read high for muscular people and low for people who have lost muscle. It also does not show where body fat is carried. It is a screening indicator, not a complete picture of health.',
    },
    {
      q: 'Can I use this BMI calculator for children?',
      a: 'No. Children and teenagers are assessed using BMI-for-age percentiles, not the adult ranges shown here. Ask a paediatrician or doctor.',
    },
    {
      q: 'Does the result mean I have a health condition?',
      a: 'No. The result is not a diagnosis. If you are concerned about your weight or health, speak to a doctor or another qualified health professional.',
    },
  ],
  related: [
    { slug: 'unit-converter', blurb: 'Convert kilograms to pounds and centimetres to inches.' },
    { slug: 'age-calculator', blurb: 'Find your exact age in years, months and days.' },
  ],
};

export default content;
