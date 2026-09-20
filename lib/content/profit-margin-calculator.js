const content = {
  slug: 'profit-margin-calculator',
  name: 'Profit Margin Calculator',
  category: 'business',
  icon: 'TrendingUp',
  shortDescription: 'Calculate profit, profit margin and markup from revenue and cost.',
  seo: {
    title: 'Profit Margin Calculator — Calculate Profit & Margin',
    description:
      'Use our profit margin calculator to find profit, profit margin percentage and markup from your selling price and cost, and learn how margin differs from markup.',
    keywords: [
      'profit margin calculator', 'profit margin calculator online', 'calculate profit margin', 'profit margin calculation',
      'profit percentage calculator', 'how to calculate profit margin', 'profit margin formula',
      'gross profit margin calculator', 'profit margin vs markup', 'how to calculate profit percentage',
    ],
  },
  intro:
    'Enter your revenue (selling price) and your cost to see your profit, your profit margin and your markup. Margin and markup are often confused, so the results show both side by side.',
  formula: {
    items: [
      { label: 'Profit', expression: 'Profit = Revenue − Cost' },
      { label: 'Profit margin', expression: 'Margin % = Profit ÷ Revenue × 100' },
      { label: 'Markup', expression: 'Markup % = Profit ÷ Cost × 100' },
    ],
    note: 'Enter your cost of goods sold to see gross profit margin, or your total costs to see net profit margin. The formulas are the same.',
  },
  howTo: {
    steps: [
      'Enter the revenue or selling price.',
      'Enter the total cost for the same item or period.',
      'Select Calculate to see the profit, margin and markup.',
    ],
    outro:
      'A negative profit means a loss, and the result says so. Markup cannot be calculated when the cost is zero, so it is shown as not defined. To see how a sale changes your price, try the [Discount Calculator](/calculators/discount-calculator).',
  },
  example: {
    title: 'Worked example',
    lines: [
      'An item costs **60** and sells for **100**:',
      'Profit = 100 − 60 = **40**.',
      'Margin = 40 ÷ 100 × 100 = **40%**.',
      'Markup = 40 ÷ 60 × 100 = **66.67%**.',
    ],
  },
  extraSections: [
    {
      id: 'margin-vs-markup',
      heading: 'Profit margin vs markup',
      paragraphs: [
        '**Profit margin** is profit as a share of the selling price. **Markup** is profit as a share of the cost. Because the selling price is larger than the cost when you make a profit, margin is always a smaller percentage than markup.',
        'This matters when you set prices. Adding a 50% markup to a cost of 100 gives a selling price of 150, but the margin on that sale is only 33.3%. To earn a 50% margin you would need a selling price of 200, which is a markup of 100%.',
      ],
      table: {
        caption: 'The same sale measured two ways',
        headers: ['Measure', 'Profit margin', 'Markup'],
        rows: [
          ['Compared with', 'Selling price', 'Cost'],
          ['Formula', 'Profit ÷ Revenue', 'Profit ÷ Cost'],
          ['Cost 60, price 100', '40%', '66.67%'],
          ['Highest possible', 'Below 100%', 'No upper limit'],
        ],
      },
    },
  ],
  faqs: [
    {
      q: 'What is the difference between profit margin and markup?',
      a: 'Profit margin is profit divided by revenue, and markup is profit divided by cost. The same sale gives a lower margin percentage than markup percentage. Use margin to see how much of each sale you keep, and markup to set a price from a cost.',
    },
    {
      q: 'How do I calculate profit margin?',
      a: 'Subtract your cost from your revenue to get profit, divide that by revenue and multiply by 100. For example, a profit of 40 on revenue of 100 is a 40% margin.',
    },
    {
      q: 'How do I calculate profit percentage?',
      a: 'It depends on what the percentage is measured against. Against revenue it is the profit margin, and against cost it is the markup. This calculator shows both.',
    },
    {
      q: 'Can profit margin be negative?',
      a: 'Yes. If the cost is higher than the revenue you make a loss, and the margin is negative. For example, selling at 80 what cost 100 is a −25% margin.',
    },
    {
      q: 'What is a good profit margin?',
      a: 'It varies widely by industry, business model and costs, so there is no single good number. Compare your figures with similar businesses and with your own results over time.',
    },
  ],
  related: [
    { slug: 'percentage-calculator', blurb: 'Solve any percentage problem behind your pricing.' },
    { slug: 'discount-calculator', blurb: 'See the sale price and savings for a percentage off.' },
  ],
};

export default content;
