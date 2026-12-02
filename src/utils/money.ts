import { STORE } from '../config/store.ts';

/** Format minor units (poisha) as a currency string, e.g. 9500 -> "৳95". */
export const formatMoney = (minor: number): string => {
  const major = minor / 100;
  const text = Number.isInteger(major) ? major.toLocaleString('en-US') : major.toFixed(2);
  return `${STORE.currencySymbol}${text}`;
};
