// Discount and sale price calculation. Tax (optional) is applied after the discount.
import { roundTo } from '../format.js';
import { fail, readFields } from './shared.js';

export function calculateDiscount({ price, discount, tax }) {
  const { values, errors, hasErrors } = readFields({
    price: [price, { label: 'original price', positive: true }],
    discount: [discount, { label: 'discount percentage', min: 0, max: 100 }],
    tax: [tax, { label: 'tax rate', min: 0, max: 100, optional: true }],
  });
  if (hasErrors) return fail(errors);

  const original = roundTo(values.price, 2);
  const discountAmount = roundTo((original * values.discount) / 100, 2);
  const salePrice = roundTo(original - discountAmount, 2);
  const taxAmount = roundTo((salePrice * values.tax) / 100, 2);
  const total = roundTo(salePrice + taxAmount, 2);

  return {
    ok: true,
    originalPrice: original,
    discountPercent: values.discount,
    discountAmount,
    salePrice,
    taxPercent: values.tax,
    hasTax: values.tax > 0,
    taxAmount,
    total,
    amountSaved: discountAmount,
  };
}
