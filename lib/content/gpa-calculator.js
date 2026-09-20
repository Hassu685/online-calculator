const content = {
  slug: 'gpa-calculator',
  name: 'GPA Calculator',
  category: 'students',
  icon: 'GraduationCap',
  shortDescription: 'Calculate a credit-weighted grade point average from your courses, grades and credits.',
  seo: {
    title: 'GPA Calculator — Calculate Your Grade Point Average',
    description:
      'Use our GPA calculator to work out your grade point average from course grades and credits. Choose a 4.0 or 4.3 scale, or enter your own grade points.',
    keywords: [
      'GPA calculator', 'GPA calculator online', 'college GPA calculator', 'high school GPA calculator', 'calculate GPA',
      'how to calculate GPA', 'GPA calculation formula', 'weighted GPA calculator', 'calculate GPA from grades',
      'GPA calculator with credits',
    ],
  },
  intro:
    'Add each course with its credits and grade to calculate a credit-weighted GPA. Pick the grade scale your school uses, or enter your own grade points. You can open the full scale under the form to see exactly what each grade is worth.',
  notice: {
    title: 'Check your school’s scale',
    text: 'Schools use different grade scales and rules for repeated courses, pass/fail grades and weighting. Choose the scale that matches your school, or use custom grade points. For official results, always rely on your institution’s records.',
  },
  formula: {
    items: [
      { label: 'GPA', expression: 'GPA = Σ (Grade points × Credits) ÷ Σ Credits' },
      { label: 'Quality points for one course', expression: 'Quality points = Grade points × Credits' },
      { label: 'Honors / AP weighting (optional)', expression: 'Weighted points = Grade points + 0.5 (honors) or + 1.0 (AP / IB), for passing grades' },
    ],
    note: 'Courses with more credits count more. A failing grade (0 points) earns no honors or AP bonus.',
  },
  howTo: {
    steps: [
      'Choose your grade scale. The default is the common 4.0 scale with plus and minus grades.',
      'Enter the credits and pick the grade for each course. Adding a course name is optional and helps you keep track.',
      'For honors or AP courses, choose the course level if your school adds extra points.',
      'Select Add course for more rows, or Remove to delete one. Then select Calculate.',
    ],
    outro:
      'Once you have a GPA for each semester, combine them with the [CGPA Calculator](/calculators/cgpa-calculator). If you need to express a grade as a percentage, try the [Percentage Calculator](/calculators/percentage-calculator).',
  },
  example: {
    title: 'Worked example',
    lines: [
      '**Calculus** (4 credits, A = 4.0): 4 × 4.0 = 16.0 quality points.',
      '**History** (3 credits, B+ = 3.3): 3 × 3.3 = 9.9 quality points.',
      '**Chemistry** (3 credits, B− = 2.7): 3 × 2.7 = 8.1 quality points.',
      'Total = 34.0 quality points over 10 credits, so **GPA = 3.40**.',
    ],
  },
  faqs: [
    {
      q: 'How do I calculate my GPA?',
      a: 'Multiply each course’s grade points by its credits, add these together, then divide by the total number of credits. This calculator does that for every course you enter.',
    },
    {
      q: 'What is a weighted GPA?',
      a: 'A weighted GPA gives extra points for harder courses such as honors or AP classes, so the result can go above 4.0. Every course here is also weighted by its credits. Choose a course level for the extra points, or enter your own grade points.',
    },
    {
      q: 'What if my school uses a different grade scale?',
      a: 'Choose “Custom grade points” and type the value your school assigns to each grade, from 0 to 10. This works for 5.0, 9.0 and 10.0 scales as well.',
    },
    {
      q: 'What is the difference between GPA and CGPA?',
      a: 'GPA usually covers one term or one set of courses, while CGPA is the cumulative result across several semesters. The [CGPA Calculator](/calculators/cgpa-calculator) combines semester GPAs into one figure.',
    },
    {
      q: 'Is this GPA official?',
      a: 'No. It is an estimate based on the scale and numbers you enter. Your school’s transcript is the official record.',
    },
  ],
  related: [
    { slug: 'cgpa-calculator', blurb: 'Combine semester GPAs into a cumulative result.' },
    { slug: 'percentage-calculator', blurb: 'Turn scores into percentages and back.' },
  ],
};

export default content;
