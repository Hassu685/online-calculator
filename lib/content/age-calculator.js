const content = {
  slug: 'age-calculator',
  name: 'Age Calculator',
  category: 'date-time',
  icon: 'Cake',
  shortDescription: 'Find your exact age in years, months and days, plus your next birthday.',
  seo: {
    title: 'Age Calculator — Calculate Your Exact Age',
    description:
      'Use our age calculator to find your exact age in years, months and days from your date of birth, plus your next birthday and total days lived.',
    keywords: [
      'age calculator', 'age calculator online', 'calculate age', 'age calculator from date of birth',
      'date of birth age calculator', 'how old am I calculator', 'exact age calculator', 'age in years months and days',
    ],
  },
  intro:
    'Enter a date of birth to see your exact age in years, months and days, when your next birthday falls and how many days you have been alive. By default it uses today’s date, and you can change it to any other date.',
  formula: {
    items: [
      { label: 'Age', expression: 'Age = Calculation date − Date of birth' },
      { label: 'Whole years and months', expression: 'Count complete months from the birth date, then group every 12 into a year' },
      { label: 'Remaining days', expression: 'Days = Calculation date − the most recent monthly anniversary of the birth date' },
      { label: 'Total days', expression: 'Total days = number of calendar days between the two dates' },
    ],
    note: 'Months are counted once the birth day-of-month has been reached. If a month is too short for that day (for example the 31st), its last day counts as the anniversary.',
  },
  howTo: {
    steps: [
      'Enter your date of birth.',
      'Leave the second date as today, or change it to work out an age on another date, such as a school cut-off or a future event.',
      'Select Calculate to see your age, your total months, weeks and days, and your next birthday.',
    ],
    outro:
      'The calculation uses calendar dates only, so your time zone or daylight saving changes never shift the result. To measure the time between any two dates rather than an age, use the [Date Difference Calculator](/calculators/date-difference-calculator).',
  },
  example: {
    title: 'Worked example',
    lines: [
      'Born on **March 15, 1995**, checked on **September 10, 2026**:',
      'March 15, 1995 → August 15, 2026 is 31 years and 5 months.',
      'August 15 → September 10 is 26 more days.',
      'Result: **31 years, 5 months, 26 days**, which is 11,502 days in total. The next birthday is March 15, 2027, when the person turns 32.',
    ],
  },
  faqs: [
    {
      q: 'How do I calculate my age from my date of birth?',
      a: 'Subtract your birth date from the date you are measuring to. Count the full years first, then the full months left over, then the remaining days. This calculator does that for you and shows the total in months, weeks and days as well.',
    },
    {
      q: 'Can I calculate my exact age in days?',
      a: 'Yes. The results include your total number of days lived up to the calculation date, along with total weeks and total months.',
    },
    {
      q: 'How does it handle a birthday on February 29?',
      a: 'In years without a February 29, the birthday is treated as February 28. The result is still counted in whole calendar days, so leap years are always accounted for.',
    },
    {
      q: 'Does my time zone change the answer?',
      a: 'No. Only the calendar dates you enter are used, with no clock times, so the answer is the same anywhere in the world.',
    },
    {
      q: 'Can I use it for official or legal age checks?',
      a: 'It is a good guide, but rules differ. Some organisations and cultures count age differently, so check the exact rule that applies to you.',
    },
  ],
  related: [
    { slug: 'date-difference-calculator', blurb: 'Count the days, weeks and months between any two dates.' },
  ],
};

export default content;
