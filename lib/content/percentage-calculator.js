const content = {
  slug: 'percentage-calculator',
  name: 'Percentage Calculator',
  category: 'math',
  icon: 'Percent',
  shortDescription: 'Find a percentage of a number, a percentage change, or a number after an increase or decrease.',
  seo: {
    title: 'Percentage Calculator — Calculate Percentages Online',
    description:
      'Use our percentage calculator to quickly calculate percentages, percentage increases, decreases, and common percentage problems online.',
    keywords: [
      'percentage calculator', 'percentage calculator online', 'calculate percentage', 'percentage calculation',
      'percent calculator', 'percentage formula', 'how to calculate percentage', 'percentage increase calculator',
      'percentage decrease calculator',
    ],
  },
  intro:
    'Choose the kind of percentage problem you have, enter two numbers and get the answer with the working shown. It covers a percentage of a number, what percentage one number is of another, and percentage increase or decrease.',
  formula: {
    items: [
      { label: 'Percentage of a number', expression: 'Result = (Percentage ÷ 100) × Number' },
      { label: 'What percentage one number is of another', expression: 'Percentage = (Part ÷ Whole) × 100' },
      { label: 'Percentage change', expression: 'Change % = ((New − Old) ÷ |Old|) × 100' },
      { label: 'Increase a number by a percentage', expression: 'New number = Number × (1 + Percentage ÷ 100)' },
      { label: 'Decrease a number by a percentage', expression: 'New number = Number × (1 − Percentage ÷ 100)' },
    ],
    note: '“Percent” means “per hundred”, so 25% is the same as 25 ÷ 100, or 0.25. A positive percentage change is an increase and a negative one is a decrease.',
  },
  howTo: {
    steps: [
      'Pick the calculation type that matches your question.',
      'Enter the two numbers. The labels change with the type so you always know which is which.',
      'Select Calculate to see the answer and the step-by-step working.',
      'Select Reset to clear everything and start a new calculation.',
    ],
    outro:
      'Decimals such as 12.5 work as well as whole numbers, and you can enter negative values. Results that would need a division by zero, such as “what percentage is 5 of 0”, show a helpful message instead of a number. To turn a percentage into a price, see the [Discount Calculator](/calculators/discount-calculator).',
  },
  example: {
    title: 'Worked examples',
    lines: [
      '**20% of 250:** (20 ÷ 100) × 250 = 50.',
      '**45 out of 180:** (45 ÷ 180) × 100 = 25%.',
      '**A price rising from 80 to 100:** ((100 − 80) ÷ 80) × 100 = a 25% increase.',
      '**A price of 200 reduced by 15%:** 200 × (1 − 0.15) = 170.',
    ],
  },
  faqs: [
    {
      q: 'How do I calculate a percentage?',
      a: 'Divide the part by the whole and multiply by 100. For example, 30 out of 120 is (30 ÷ 120) × 100 = 25%. Use the “X is what % of Y” option to do this automatically.',
    },
    {
      q: 'How do I calculate 20% of a number?',
      a: 'Multiply the number by 20 and divide by 100 (or multiply by 0.2). 20% of 350 is 350 × 20 ÷ 100 = 70.',
    },
    {
      q: 'How do I find a percentage increase or decrease?',
      a: 'Subtract the old value from the new value, divide by the old value and multiply by 100. A positive result is an increase and a negative result is a decrease. The “% change” option shows which one you have.',
    },
    {
      q: 'Why can’t I calculate a percentage change from zero?',
      a: 'The formula divides by the starting value, and division by zero has no meaningful answer. If something grew from zero, its percentage growth is undefined, so the calculator asks for a different starting value.',
    },
    {
      q: 'Can a percentage be more than 100%?',
      a: 'Yes. A number that doubles has increased by 100%, and one that triples has increased by 200%. A decrease of 100% takes a positive number to zero, so a larger decrease gives a negative result.',
    },
  ],
  related: [
    { slug: 'discount-calculator', blurb: 'Turn a percentage into a sale price, savings amount and optional tax.' },
    { slug: 'profit-margin-calculator', blurb: 'Work out profit as a percentage of revenue or cost.' },
    { slug: 'gpa-calculator', blurb: 'Weighted averages for grades and credits.' },
  ],
};

export default content;
