'use client';

import { useRef } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import CalculatorForm from '../CalculatorForm';
import CalculatorInput from '../CalculatorInput';
import { SelectField } from '../FormControls';
import Button from '../Button';
import { ResultNotes, ResultRows, ResultSteps, ResultValue } from '../CalculatorResult';
import useCalculatorForm from './useCalculatorForm';
import { CONVERSION_MODES, calculateCgpa } from '@/lib/calculators/cgpa';
import { formatNumber, formatPercent } from '@/lib/format';

const MAX_ROWS = 20;
const emptyRow = (id) => ({ id, name: '', gpa: '', credits: '' });
const INITIAL = {
  scaleMax: '4',
  semesters: [emptyRow(1), emptyRow(2)],
  conversion: 'none',
  multiplier: '',
};

export default function CgpaCalculator() {
  const nextId = useRef(3);
  const form = useCalculatorForm({ initialValues: INITIAL, calculate: calculateCgpa });
  const { values, errors, setValue, patchValues } = form;
  const rowErrors = errors.rows || {};

  const updateRow = (id, field, value) =>
    setValue('semesters', values.semesters.map((row) => (row.id === id ? { ...row, [field]: value } : row)));
  const addRow = () => {
    if (values.semesters.length >= MAX_ROWS) return;
    patchValues({ semesters: [...values.semesters, emptyRow(nextId.current++)] });
  };
  const removeRow = (id) => {
    if (values.semesters.length <= 1) return;
    patchValues({ semesters: values.semesters.filter((row) => row.id !== id) });
  };

  return (
    <CalculatorForm
      layout="stacked"
      form={form}
      title="Enter your semesters"
      emptyText="Add each semester’s GPA and credit hours, then select Calculate."
      renderResult={(r) => (
        <>
          <ResultValue label="Your CGPA" value={formatNumber(r.cgpa, { maxDecimals: 2, minDecimals: 2 })} sub={`On a scale of ${formatNumber(r.scaleMax, { maxDecimals: 2 })}`} />
          <ResultRows
            rows={[
              r.percentage && { label: 'Percentage', value: formatPercent(r.percentage.value), strong: true },
              r.percentage && { label: 'Conversion used', value: r.percentage.method },
              { label: 'Total credit hours', value: formatNumber(r.totalCredits, { maxDecimals: 2 }) },
              { label: 'Semesters counted', value: formatNumber(r.semesterCount, { maxDecimals: 0 }) },
            ]}
          />
          <ResultSteps
            steps={[
              `Σ (GPA × credit hours) = ${formatNumber(r.weightedPoints, { maxDecimals: 2 })}`,
              `${formatNumber(r.weightedPoints, { maxDecimals: 2 })} ÷ ${formatNumber(r.totalCredits, { maxDecimals: 2 })} credit hours = ${formatNumber(r.cgpa, { maxDecimals: 2 })}`,
            ]}
          />
          <ResultNotes notes={r.notes} />
        </>
      )}
    >
      <CalculatorInput
        id="cgpa-scale"
        label="GPA scale maximum"
        value={values.scaleMax}
        onChange={(v) => setValue('scaleMax', v)}
        error={errors.scaleMax}
        hint="For example 4, 5 or 10."
        placeholder="4"
      />

      <div className="rows">
        <div className="rows__head rows__head--cgpa" aria-hidden="true">
          <span>Semester (optional)</span>
          <span>Semester GPA</span>
          <span>Credit hours</span>
          <span />
        </div>
        {values.semesters.map((row, index) => {
          const e = rowErrors[index] || {};
          const n = index + 1;
          return (
            <div key={row.id} className="rows__row rows__row--cgpa" role="group" aria-label={`Semester ${n}`}>
              <CalculatorInput id={`cgpa-name-${row.id}`} label={`Semester ${n} name`} inputMode="text" value={row.name} onChange={(v) => updateRow(row.id, 'name', v)} placeholder={`Semester ${n}`} maxLength={60} />
              <CalculatorInput id={`cgpa-gpa-${row.id}`} label={`Semester ${n} GPA`} value={row.gpa} onChange={(v) => updateRow(row.id, 'gpa', v)} error={e.gpa} placeholder="3.5" />
              <CalculatorInput id={`cgpa-credits-${row.id}`} label={`Semester ${n} credit hours`} value={row.credits} onChange={(v) => updateRow(row.id, 'credits', v)} error={e.credits} placeholder="15" />
              <button
                type="button"
                className="icon-btn rows__remove"
                onClick={() => removeRow(row.id)}
                disabled={values.semesters.length <= 1}
                aria-label={`Remove semester ${n}`}
                title={`Remove semester ${n}`}
              >
                <Trash2 size={18} aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>

      <div className="rows__add">
        <Button variant="secondary" onClick={addRow} disabled={values.semesters.length >= MAX_ROWS}>
          <Plus size={16} aria-hidden="true" /> Add semester
        </Button>
      </div>

      <SelectField
        id="cgpa-conversion"
        label="Convert CGPA to percentage"
        value={values.conversion}
        onChange={(v) => setValue('conversion', v, { clearResult: true })}
        options={CONVERSION_MODES.map((m) => ({ value: m.id, label: m.label }))}
        hint="Conversion rules differ between institutions. Use your institution’s official rule."
        optional
      />
      {values.conversion === 'multiplier' && (
        <CalculatorInput
          id="cgpa-multiplier"
          label="Multiplier"
          value={values.multiplier}
          onChange={(v) => setValue('multiplier', v)}
          error={errors.multiplier}
          hint="The factor your institution multiplies CGPA by to get a percentage."
          placeholder="9.5"
        />
      )}
    </CalculatorForm>
  );
}
