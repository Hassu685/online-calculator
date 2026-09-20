const content = {
  slug: 'loan-calculator',
  name: 'Loan Calculator',
  category: 'finance',
  icon: 'Landmark',
  shortDescription: 'Estimate the monthly payment, total repayment and total interest on a fixed-rate loan.',
  seo: {
    title: 'Loan Calculator — Estimate Monthly Loan Payments',
    description:
      'Use our loan calculator to estimate your monthly payment, total repayment and total interest for a fixed-rate loan, by loan amount, rate and term.',
    keywords: [
      'loan calculator', 'loan calculator online', 'loan payment calculator', 'monthly loan payment calculator',
      'loan interest calculator', 'how to calculate monthly loan payment', 'calculate loan payment',
      'loan payment formula', 'monthly payment calculator', 'total loan interest calculator',
    ],
  },
  intro:
    'Enter the amount you want to borrow, the annual interest rate and the length of the loan to estimate your monthly payment, the total you would repay and how much of that is interest.',
  notice: {
    title: 'Estimates only',
    text: 'Results are estimates for a fixed-rate loan with equal monthly payments. They do not include fees, insurance, taxes or other charges, and they are not financial advice or an offer of credit. Your lender’s figures may differ.',
  },
  formula: {
    items: [
      { label: 'Monthly payment', expression: 'M = P × r ÷ (1 − (1 + r)^−n)' },
      { label: 'Where', expression: 'P = loan amount, r = annual rate ÷ 12 ÷ 100, n = number of monthly payments' },
      { label: 'Zero-interest loan', expression: 'M = P ÷ n' },
      { label: 'Totals', expression: 'Total paid = M × n, and Total interest = Total paid − P' },
    ],
    note: 'This is the standard amortisation formula. The monthly payment is rounded to the nearest cent, so a lender’s final payment can differ by a few cents.',
  },
  howTo: {
    steps: [
      'Enter the loan amount you plan to borrow.',
      'Enter the yearly interest rate as a percentage, for example 6.5.',
      'Enter the loan term and choose whether it is in years or months.',
      'Select Calculate to see the monthly payment, total payment and total interest.',
    ],
    outro:
      'Trying different terms shows the trade-off clearly: a longer term lowers the monthly payment but increases the total interest. If you are comparing the price of something you plan to finance, the [Discount Calculator](/calculators/discount-calculator) can help you work out the purchase price first.',
  },
  example: {
    title: 'Worked example',
    lines: [
      'Borrowing **10,000** at **6%** a year for **3 years** (36 months):',
      'Monthly rate r = 6 ÷ 12 ÷ 100 = 0.005.',
      'M = 10,000 × 0.005 ÷ (1 − 1.005^−36) = **304.22**.',
      'Total paid = 304.22 × 36 = **10,951.92**, so total interest is **951.92**.',
    ],
  },
  faqs: [
    {
      q: 'How is a monthly loan payment calculated?',
      a: 'The payment is set so that equal monthly amounts pay off both the borrowed amount and the interest over the full term. The formula uses the loan amount, the monthly interest rate and the number of payments.',
    },
    {
      q: 'What is the difference between the interest rate and the APR?',
      a: 'The interest rate is the cost of borrowing the money. The APR usually also includes certain fees, so it is typically higher. This calculator uses the interest rate you enter and does not add fees.',
    },
    {
      q: 'Does a longer loan term save money?',
      a: 'It lowers each monthly payment, but you pay interest for longer, so the total interest is usually higher. Compare a few terms to see the difference.',
    },
    {
      q: 'Can I use this for a car loan or a mortgage?',
      a: 'It works for any fixed-rate loan with equal monthly payments. For a mortgage it shows only the loan repayment, and does not include property tax, insurance or fees.',
    },
    {
      q: 'What if my loan has 0% interest?',
      a: 'Enter 0 as the rate. The calculator then divides the amount evenly across all the months.',
    },
  ],
  related: [
    { slug: 'discount-calculator', blurb: 'Work out the sale price before you borrow to pay for it.' },
    { slug: 'profit-margin-calculator', blurb: 'Check the margins on a business purchase or sale.' },
  ],
};

export default content;
