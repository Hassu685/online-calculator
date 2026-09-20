'use client';

import { ArrowUpDown } from 'lucide-react';
import CalculatorForm from '../CalculatorForm';
import CalculatorInput from '../CalculatorInput';
import { SelectField } from '../FormControls';
import { ResultRows, ResultValue } from '../CalculatorResult';
import useCalculatorForm from './useCalculatorForm';
import {
  POPULAR_CONVERSIONS, UNIT_CATEGORIES, convertUnits, convertValue, getCategory,
} from '@/lib/calculators/unitConverter';
import { formatSmart } from '@/lib/format';

const first = UNIT_CATEGORIES[0];
const INITIAL = { category: first.id, from: first.defaultFrom, to: first.defaultTo, value: '' };

const unitLabel = (u) => `${u.name} (${u.symbol})`;
const sectionId = (categoryId) => (categoryId === 'data' ? 'data-storage' : categoryId);

export default function UnitConverter() {
  const form = useCalculatorForm({ initialValues: INITIAL, calculate: convertUnits });
  const { values, errors, patchValues, setValue } = form;
  const category = getCategory(values.category);

  const chooseCategory = (id) => {
    const next = getCategory(id);
    patchValues({ category: id, from: next.defaultFrom, to: next.defaultTo }, { clearResult: true });
  };
  const swap = () => patchValues({ from: values.to, to: values.from });

  return (
    <CalculatorForm
      form={form}
      title="Choose units and enter a value"
      submitLabel="Convert"
      emptyText="Enter a value and select Convert to see the result."
      renderResult={(r) => {
        const oneUnit = convertValue(r.category, r.from.id, r.to.id, 1);
        return (
          <>
            <ResultValue
              label={`${r.inputDisplay} ${r.from.symbol} equals`}
              value={`${r.display} ${r.to.symbol}`}
              sub={r.sameUnit ? 'Both units are the same.' : `1 ${r.from.symbol} = ${formatSmart(oneUnit)} ${r.to.symbol}`}
            />
            <details className="all-units">
              <summary>Show in all units</summary>
              <ResultRows
                rows={r.all
                  .filter((row) => row.value !== null)
                  .map((row) => ({ label: `${row.name} (${row.symbol})`, value: formatSmart(row.value), strong: row.id === r.to.id }))}
              />
            </details>
          </>
        );
      }}
      footer={
        <div className="quick">
          <h3 className="quick__title">Popular conversions</h3>
          <div className="chips">
            {POPULAR_CONVERSIONS.map((item) => (
              <button
                key={item.label}
                type="button"
                className="chip"
                onClick={() => patchValues({ category: item.category, from: item.from, to: item.to }, { clearResult: true })}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      }
    >
      <div className="chips chips--scroll" role="group" aria-label="Category">
        {UNIT_CATEGORIES.map((c) => (
          <button key={c.id} type="button" className="chip" aria-pressed={values.category === c.id} onClick={() => chooseCategory(c.id)}>
            {c.label}
          </button>
        ))}
      </div>

      <CalculatorInput
        id="unit-value"
        label="Value"
        value={values.value}
        onChange={(v) => setValue('value', v)}
        error={errors.value}
        placeholder="1"
      />

      <div className="unit-pair">
        <SelectField
          id="unit-from"
          label="From"
          value={values.from}
          onChange={(v) => setValue('from', v)}
          error={errors.from}
          options={category.units.map((u) => ({ value: u.id, label: unitLabel(u) }))}
        />
        <button type="button" className="icon-btn unit-pair__swap" onClick={swap} aria-label="Swap units" title="Swap units">
          <ArrowUpDown size={18} aria-hidden="true" />
        </button>
        <SelectField
          id="unit-to"
          label="To"
          value={values.to}
          onChange={(v) => setValue('to', v)}
          error={errors.to}
          options={category.units.map((u) => ({ value: u.id, label: unitLabel(u) }))}
        />
      </div>

      {category.note && <p className="field__hint">{category.note}</p>}
      <p className="field__hint">
        <a href={`#${sectionId(category.id)}`}>See common {category.label.toLowerCase()} conversions</a> below.
      </p>
    </CalculatorForm>
  );
}
