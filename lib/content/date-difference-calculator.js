const content = {
  slug: 'date-difference-calculator',
  name: 'Date Difference Calculator',
  category: 'date-time',
  icon: 'CalendarRange',
  shortDescription: 'Count the days, weeks, months and years between two dates.',
  seo: {
    title: 'Date Difference Calculator — Calculate Days Between Dates',
    description:
      'Use our date difference calculator to find the number of days, weeks, months and years between two dates, including leap years and an optional end date.',
    keywords: [
      'date difference calculator', 'date calculator', 'days between dates calculator', 'calculate days between dates',
      'date difference calculator online', 'how many days between two dates', 'calculate days between two dates',
      'days calculator between dates', 'date difference in days', 'calculate number of days between dates',
    ],
  },
  intro:
    'Pick a start date and an end date to see how many days lie between them, and the same span in weeks, months and years. Leap years are handled automatically, and time zones never change the answer.',
  formula: {
    items: [
      { label: 'Total days', expression: 'Days = End date − Start date (calendar days)' },
      { label: 'Weeks', expression: 'Weeks = Days ÷ 7, with the remainder shown as days' },
      { label: 'Years, months and days', expression: 'Count whole months from the start date, group 12 into a year, then count the remaining days' },
    ],
    note: 'Months have different lengths, so the years, months and days breakdown is not the same as dividing days by 30. Tick “Include the end date” to count both the first and last day.',
  },
  howTo: {
    steps: [
      'Enter the start date.',
      'Enter the end date. If it is earlier than the start date, the calculator still shows the gap and tells you the dates were reversed.',
      'Tick “Include the end date” if you want to count both days, for example a hotel stay counted by day.',
      'Select Calculate to see the totals and the years, months and days breakdown.',
    ],
    outro:
      'To find someone’s age or the days until their next birthday, use the [Age Calculator](/calculators/age-calculator).',
  },
  example: {
    title: 'Worked example',
    lines: [
      'From **January 1, 2024** to **December 31, 2024** (a leap year):',
      'Total days = **365**, which is 52 weeks and 1 day.',
      'The breakdown is **0 years, 11 months and 30 days**.',
      'Counting the end date as well gives **366 days**, exactly 1 year.',
    ],
  },
  faqs: [
    {
      q: 'How many days are there between two dates?',
      a: 'Subtract the start date from the end date, counting calendar days. This calculator does it for you and accounts for months of different lengths and leap years.',
    },
    {
      q: 'Does the calculation include the end date?',
      a: 'By default it does not, so January 1 to January 2 is 1 day. Tick “Include the end date” to count both the first and last day, which would give 2.',
    },
    {
      q: 'Does it handle leap years?',
      a: 'Yes. February 29 is counted in leap years such as 2024 and is skipped in other years.',
    },
    {
      q: 'Why don’t months equal days divided by 30?',
      a: 'Calendar months range from 28 to 31 days. The breakdown counts real calendar months, so it is more accurate than an average.',
    },
    {
      q: 'What happens if my end date is before my start date?',
      a: 'The calculator shows the gap between the two dates as a positive number and tells you the dates were reversed.',
    },
  ],
  related: [
    { slug: 'age-calculator', blurb: 'Turn a date of birth into an exact age and next birthday.' },
  ],
};

export default content;
