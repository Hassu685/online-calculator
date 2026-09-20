'use client';

import { useRef } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import CalculatorForm from '../CalculatorForm';
import CalculatorInput from '../CalculatorInput';
import { SelectField } from '../FormControls';
import Button from '../Button';
import { ResultRows, ResultValue } from '../CalculatorResult';
import useCalculatorForm from './useCalculatorForm';
import {
  COURSE_LEVELS, CUSTOM_MAX_POINTS, CUSTOM_SCALE_ID, GRADE_SCALES, calculateGpa, getScale,
} from '@/lib/calculators/gpa';
import { formatNumber } from '@/lib/format';

const MAX_ROWS = 30;
const emptyRow = (id) => ({ id, name: '', credits: '', grade: '', level: 'standard' });
const INITIAL = { scaleId: GRADE_SCALES[0].id, courses: [emptyRow(1), emptyRow(2), emptyRow(3)] };

const SCALE_OPTIONS = [
  ...GRADE_SCALES.map((s) => ({ value: s.id, label: s.label })),
  { value: CUSTOM_SCALE_ID, label: `Custom grade points (0 – ${CUSTOM_MAX_POINTS})` },
];

export default function GpaCalculator() {
  const nextId = useRef(4);
  const form = useCalculatorForm({ initialValues: INITIAL, calculate: calculateGpa });
  const { values, errors, setValue, patchValues } = form;
  const rowErrors = errors.rows || {};
  const isCustom = values.scaleId === CUSTOM_SCALE_ID;
  const scale = getScale(values.scaleId);

  const updateRow = (id, field, value) =>
    setValue('courses', values.courses.map((row) => (row.id === id ? { ...row, [field]: value } : row)));

  const addRow = () => {
    if (values.courses.length >= MAX_ROWS) return;
    patchValues({ courses: [...values.courses, emptyRow(nextId.current++)] });
  };
  const removeRow = (id) => {
    if (values.courses.length <= 1) return;
    patchValues({ courses: values.courses.filter((row) => row.id !== id) });
  };

  const gradeOptions = scale
    ? [{ value: '', label: 'Choose…' }, ...scale.grades.map((g) => ({ value: g.grade, label: `${g.grade} (${g.points.toFixed(1)})` }))]
    : [];

  return (
    <CalculatorForm
      layout="stacked"
      form={form}
      title="Enter your courses"
      emptyText="Add your courses, credits and grades, then select Calculate."
      renderResult={(r) => (
        <>
          <ResultValue label="Your GPA" value={formatNumber(r.gpa, { maxDecimals: 2, minDecimals: 2 })} sub={r.hasWeighting ? 'Includes honors / AP points' : undefined} />
          <ResultRows
            rows={[
              r.hasWeighting && { label: 'GPA without honors / AP points', value: formatNumber(r.unweightedGpa, { maxDecimals: 2, minDecimals: 2 }) },
              { label: 'Total credits', value: formatNumber(r.totalCredits, { maxDecimals: 2 }) },
              { label: 'Total quality points', value: formatNumber(r.qualityPoints, { maxDecimals: 2 }) },
              { label: 'Courses counted', value: formatNumber(r.courseCount, { maxDecimals: 0 }) },
              { label: 'Grade scale', value: r.scaleId === CUSTOM_SCALE_ID ? 'Custom grade points' : getScale(r.scaleId).label },
            ]}
          />
        </>
      )}
      footer={
        scale && (
          <details className="scale-details">
            <summary>View the grade scale</summary>
            <p className="scale-details__text">{scale.description}</p>
            <div className="scale-details__grid">
              {scale.grades.map((g) => (
                <span key={g.grade} className="scale-details__item"><strong>{g.grade}</strong> {g.points.toFixed(1)}</span>
              ))}
            </div>
          </details>
        )
      }
    >
      <SelectField
        id="gpa-scale"
        label="Grade scale"
        value={values.scaleId}
        onChange={(v) => patchValues({ scaleId: v, courses: values.courses.map((row) => ({ ...row, grade: '' })) }, { clearResult: true })}
        options={SCALE_OPTIONS}
        error={errors.scaleId}
        hint={isCustom ? 'Type the grade points your school assigns to each grade.' : undefined}
      />

      <div className="rows">
        <div className="rows__head" aria-hidden="true">
          <span>Course (optional)</span>
          <span>Credits</span>
          <span>{isCustom ? 'Grade points' : 'Grade'}</span>
          <span>Level</span>
          <span />
        </div>
        {values.courses.map((row, index) => {
          const e = rowErrors[index] || {};
          const n = index + 1;
          return (
            <div key={row.id} className="rows__row rows__row--gpa" role="group" aria-label={`Course ${n}`}>
              <CalculatorInput id={`gpa-name-${row.id}`} label={`Course ${n} name`} type="text" inputMode="text" value={row.name} onChange={(v) => updateRow(row.id, 'name', v)} placeholder={`Course ${n}`} maxLength={60} />
              <CalculatorInput id={`gpa-credits-${row.id}`} label={`Course ${n} credits`} value={row.credits} onChange={(v) => updateRow(row.id, 'credits', v)} error={e.credits} placeholder="3" />
              {isCustom ? (
                <CalculatorInput id={`gpa-grade-${row.id}`} label={`Course ${n} grade points`} value={row.grade} onChange={(v) => updateRow(row.id, 'grade', v)} error={e.grade} placeholder="3.5" />
              ) : (
                <SelectField id={`gpa-grade-${row.id}`} label={`Course ${n} grade`} value={row.grade} onChange={(v) => updateRow(row.id, 'grade', v)} options={gradeOptions} error={e.grade} />
              )}
              <SelectField id={`gpa-level-${row.id}`} label={`Course ${n} level`} value={row.level} onChange={(v) => updateRow(row.id, 'level', v)} options={COURSE_LEVELS.map((l) => ({ value: l.id, label: l.label }))} />
              <button
                type="button"
                className="icon-btn rows__remove"
                onClick={() => removeRow(row.id)}
                disabled={values.courses.length <= 1}
                aria-label={`Remove course ${n}`}
                title={`Remove course ${n}`}
              >
                <Trash2 size={18} aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>

      <div className="rows__add">
        <Button variant="secondary" onClick={addRow} disabled={values.courses.length >= MAX_ROWS}>
          <Plus size={16} aria-hidden="true" /> Add course
        </Button>
      </div>
    </CalculatorForm>
  );
}
