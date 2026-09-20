'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * State for a calculator form.
 *
 * - `initialValues`: plain object of string inputs (server-safe defaults).
 * - `calculate(values)`: pure function from lib/calculators returning
 *   { ok: true, ... } or { ok: false, errors: { field: message } }.
 * - `clientDefaults()`: optional, runs in the browser only (e.g. today's date).
 *
 * Results are only computed when the visitor selects Calculate. Editing an
 * input afterwards marks the shown result as `stale` instead of silently
 * changing it or hiding it.
 */
export default function useCalculatorForm({ initialValues, calculate, clientDefaults }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [stale, setStale] = useState(false);
  const [runId, setRunId] = useState(0);
  const [submitCount, setSubmitCount] = useState(0);
  const formRef = useRef(null);
  const defaultsRef = useRef(clientDefaults);
  const initialRef = useRef(initialValues);

  // Fill in browser-only defaults (like today's date) after hydration.
  useEffect(() => {
    if (defaultsRef.current) {
      setValues((current) => ({ ...current, ...defaultsRef.current() }));
    }
  }, []);

  // After a failed submit, move focus to the first invalid field.
  useEffect(() => {
    if (submitCount > 0 && Object.keys(errors).length > 0) {
      const target = formRef.current?.querySelector('[aria-invalid="true"]');
      if (target) target.focus();
    }
  }, [errors, submitCount]);

  const setValue = useCallback((name, value, options = {}) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
    if (options.clearResult) {
      setResult(null);
      setStale(false);
      setErrors({});
    } else {
      setStale(true);
    }
  }, []);

  /** Replace several values at once (used for row lists and presets). */
  const patchValues = useCallback((patch, options = {}) => {
    setValues((current) => ({ ...current, ...patch }));
    if (options.clearResult) {
      setResult(null);
      setStale(false);
      setErrors({});
    } else {
      setStale(true);
    }
  }, []);

  const submit = useCallback(
    (event) => {
      if (event) event.preventDefault();
      const outcome = calculate(values);
      setSubmitCount((n) => n + 1);
      if (outcome.ok) {
        setResult(outcome);
        setErrors({});
        setStale(false);
        setRunId((n) => n + 1);
      } else {
        setResult(null);
        setStale(false);
        setErrors(outcome.errors || {});
      }
    },
    [calculate, values],
  );

  const reset = useCallback(() => {
    setValues({ ...initialRef.current, ...(defaultsRef.current ? defaultsRef.current() : {}) });
    setErrors({});
    setResult(null);
    setStale(false);
    setSubmitCount(0);
    const first = formRef.current?.querySelector('input:not([type="radio"]):not([type="checkbox"]), select');
    if (first) first.focus();
  }, []);

  return { values, errors, result, stale, runId, formRef, setValue, patchValues, submit, reset };
}
