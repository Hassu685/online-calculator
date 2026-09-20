const content = {
  slug: 'cgpa-calculator',
  name: 'CGPA Calculator',
  category: 'students',
  icon: 'Award',
  shortDescription: 'Combine semester GPAs and credit hours into a cumulative GPA, with optional percentage.',
  seo: {
    title: 'CGPA Calculator — Calculate Your Cumulative GPA',
    description:
      'Use our CGPA calculator to combine semester GPAs and credit hours into your cumulative GPA, with an optional percentage using your institution’s own rule.',
    keywords: [
      'CGPA calculator', 'CGPA calculator online', 'calculate CGPA', 'CGPA calculation', 'CGPA to percentage',
      'how to calculate CGPA', 'CGPA calculation formula', 'calculate CGPA from semester GPA',
      'CGPA calculator with credit hours', 'how is CGPA calculated',
    ],
  },
  intro:
    'Enter the GPA and credit hours for each semester to calculate your cumulative GPA (CGPA), weighted by credit hours. You can also convert the result to a percentage using the rule your institution publishes.',
  notice: {
    title: 'Percentage conversion varies',
    text: 'There is no single CGPA-to-percentage formula that applies everywhere. Universities and boards publish their own rules. Use the official rule from your institution if you need the percentage for an application or a document.',
  },
  formula: {
    items: [
      { label: 'CGPA', expression: 'CGPA = Σ (Semester GPA × Credit hours) ÷ Σ Credit hours' },
      { label: 'Proportional percentage (optional)', expression: 'Percentage = CGPA ÷ Scale maximum × 100' },
      { label: 'Multiplier percentage (optional)', expression: 'Percentage = CGPA × Multiplier set by your institution' },
    ],
    note: 'When every semester has the same credit hours, CGPA is simply the average of the semester GPAs. With different credit hours, semesters with more credits count more.',
  },
  howTo: {
    steps: [
      'Choose the maximum of your GPA scale, such as 4, 5 or 10.',
      'Enter the GPA and credit hours for each semester. Adding a semester name is optional.',
      'Select Add semester for more rows, or Remove to delete one.',
      'If you need a percentage, choose a conversion method. Use the multiplier option if your institution publishes one.',
      'Select Calculate to see your CGPA and the working.',
    ],
    outro:
      'If you only have course grades so far, start with the [GPA Calculator](/calculators/gpa-calculator) to find each semester’s GPA.',
  },
  example: {
    title: 'Worked example',
    lines: [
      '**Semester 1:** GPA 3.2 over 18 credit hours = 57.6.',
      '**Semester 2:** GPA 3.6 over 15 credit hours = 54.0.',
      '**Semester 3:** GPA 3.8 over 16 credit hours = 60.8.',
      'Total = 172.4 over 49 credit hours, so **CGPA = 3.52** on a 4.0 scale.',
    ],
  },
  faqs: [
    {
      q: 'How is CGPA calculated?',
      a: 'Multiply each semester’s GPA by its credit hours, add the results, and divide by the total credit hours. Semesters with more credit hours have more influence on the result.',
    },
    {
      q: 'What is the difference between GPA and CGPA?',
      a: 'GPA covers one semester or term. CGPA combines all completed semesters into a single cumulative figure.',
    },
    {
      q: 'How do I convert CGPA to percentage?',
      a: 'It depends on your institution, because rules differ. Some publish a multiplier, others a formula with an offset. This calculator offers a simple proportional conversion and a custom multiplier, but you should use your institution’s official rule for anything formal.',
    },
    {
      q: 'Can I use this if my semesters have different credit hours?',
      a: 'Yes. That is what the credit hours column is for. Each semester is weighted by its credit hours.',
    },
    {
      q: 'Which GPA scale can I use?',
      a: 'Any scale up to 100. Set the scale maximum to match your institution, for example 4, 5 or 10. Each semester GPA must not be higher than that maximum.',
    },
  ],
  related: [
    { slug: 'gpa-calculator', blurb: 'Work out a semester GPA from course grades and credits.' },
    { slug: 'percentage-calculator', blurb: 'Solve other percentage problems.' },
  ],
};

export default content;
