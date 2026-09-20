const content = {
  slug: 'discount-calculator',
  name: 'Discount Calculator',
  category: 'finance',
  icon: 'BadgePercent',
  shortDescription: 'Work out the sale price, the discount amount and how much you save, with optional tax.',
  seo: {
    title: 'Discount Calculator — Calculate Sale Price & Savings',
    description:
      'Use our discount calculator to find the sale price, discount amount and total savings after a percentage off, with optional sales tax or VAT.',
    keywords: [
      'discount calculator', 'discount calculator online', 'percentage discount calculator', 'calculate discount',
      'discount percentage calculator', 'how to calculate discount percentage', 'how much is 20 percent off',
      'calculate sale price after discount', 'discount price calculator', 'how to calculate discount amount',
    ],
  },
  intro:
    'Enter the original price and the percentage off to see the discount amount, the sale price and how much you save. If you know the tax rate, add it to see the final amount you would pay.',
  formula: {
    items: [
      { label: 'Discount amount', expression: 'Discount = Original price × Discount % ÷ 100' },
      { label: 'Sale price', expression: 'Sale price = Original price − Discount' },
      { label: 'Tax (optional)', expression: 'Tax = Sale price × Tax % ÷ 100' },
      { label: 'Final price', expression: 'Final price = Sale price + Tax' },
    ],
    note: 'Tax is applied after the discount, which is how most shops and online stores work. Rules differ by country and product, so treat the tax line as an estimate.',
  },
  howTo: {
    steps: [
      'Enter the original price before any discount.',
      'Enter the discount percentage, such as 20 for 20% off.',
      'Optionally enter a tax rate if you want the final price including tax.',
      'Select Calculate to see the discount amount, sale price and amount saved.',
    ],
    outro:
      'Working out the percentage from two prices instead? Use the “% change” option in the [Percentage Calculator](/calculators/percentage-calculator). Results are rounded to two decimal places and shown without a currency symbol, so they work for any currency.',
  },
  example: {
    title: 'Worked example',
    lines: [
      'A jacket costs **100** and is **20% off**, with **8% tax**:',
      'Discount = 100 × 20 ÷ 100 = **20**, so the sale price is **80**.',
      'Tax = 80 × 8 ÷ 100 = **6.40**, so the final price is **86.40**.',
      'You save **20** compared with the original price.',
    ],
  },
  faqs: [
    {
      q: 'How do I calculate a discount?',
      a: 'Multiply the original price by the discount percentage and divide by 100 to get the amount off. Subtract that from the original price to get the sale price.',
    },
    {
      q: 'How much is 20% off $100?',
      a: '20% of $100 is $20, so the sale price is $80. The same method works for any price and any percentage.',
    },
    {
      q: 'How do I find the discount percentage from two prices?',
      a: 'Subtract the sale price from the original price, divide by the original price and multiply by 100. For example, 80 down from 100 is (100 − 80) ÷ 100 × 100 = 20% off.',
    },
    {
      q: 'Is tax calculated before or after the discount?',
      a: 'In most places tax is charged on the discounted price, and that is how this calculator works. Some coupons and regions apply tax differently, so check your receipt if the exact amount matters.',
    },
    {
      q: 'Do two discounts add together?',
      a: 'Not usually. A second discount applies to the already reduced price, so 20% off followed by another 20% off is 36% off in total, not 40%.',
    },
  ],
  related: [
    { slug: 'percentage-calculator', blurb: 'Solve any percentage problem, including percentage change between two prices.' },
    { slug: 'profit-margin-calculator', blurb: 'See how a discount affects your profit margin as a seller.' },
  ],
};

export default content;
