/**
 * The maths behind the calculators on /tools. Pure functions, standard formulas,
 * no external data. Rates are yearly percentages; money compounds monthly at
 * rate/12 unless stated. Every result is an illustration at a constant rate.
 */

export type Year = { y: number; inv: number; val: number };

const mRate = (yearlyPct: number) => yearlyPct / 100 / 12;

/** future value of a monthly SIP paid at the start of each month */
export function sip(amount: number, ratePct: number, years: number) {
  const i = mRate(ratePct), n = years * 12;
  const fv = (m: number) => (i === 0 ? amount * m : amount * ((Math.pow(1 + i, m) - 1) / i) * (1 + i));
  const pts: Year[] = Array.from({ length: years }, (_, k) => ({ y: k + 1, inv: amount * (k + 1) * 12, val: fv((k + 1) * 12) }));
  return { value: fv(n), invested: amount * n, pts };
}

/** SIP whose monthly amount rises by stepPct once a year */
export function stepUpSip(amount: number, stepPct: number, ratePct: number, years: number) {
  const i = mRate(ratePct);
  let bal = 0, inv = 0, amt = amount;
  const pts: Year[] = [];
  for (let y = 1; y <= years; y++) {
    for (let m = 0; m < 12; m++) { bal = (bal + amt) * (1 + i); inv += amt; }
    pts.push({ y, inv, val: bal });
    amt *= 1 + stepPct / 100;
  }
  return { value: bal, invested: inv, lastMonthly: amount * Math.pow(1 + stepPct / 100, years - 1), pts };
}

/** one-time investment compounding yearly */
export function lumpsum(amount: number, ratePct: number, years: number) {
  const pts: Year[] = Array.from({ length: years }, (_, k) => ({ y: k + 1, inv: amount, val: amount * Math.pow(1 + ratePct / 100, k + 1) }));
  return { value: amount * Math.pow(1 + ratePct / 100, years), invested: amount, pts };
}

/** systematic withdrawal: corpus grows monthly, a fixed amount comes out at each month end */
export function swp(corpus: number, withdrawal: number, ratePct: number, years: number) {
  const i = mRate(ratePct);
  let bal = corpus, withdrawn = 0, runsOutMonth: number | null = null;
  const pts: Year[] = [];
  for (let m = 1; m <= years * 12; m++) {
    bal = bal * (1 + i);
    const take = Math.min(withdrawal, bal);
    bal -= take; withdrawn += take;
    if (bal <= 0.5 && runsOutMonth === null) { runsOutMonth = m; bal = 0; }
    if (m % 12 === 0) pts.push({ y: m / 12, inv: bal, val: bal });
  }
  return { finalValue: bal, withdrawn, runsOutMonth, pts };
}

/** returns on an investment you already hold: absolute and annualised (CAGR) */
export function returns(invested: number, current: number, years: number) {
  const absolutePct = invested > 0 ? ((current - invested) / invested) * 100 : 0;
  const cagrPct = invested > 0 && current > 0 && years > 0 ? (Math.pow(current / invested, 1 / years) - 1) * 100 : 0;
  return { gain: current - invested, absolutePct, cagrPct };
}

/** monthly SIP needed to reach `target` in `years` at `ratePct` (paid at the start of each month) */
export function sipNeeded(target: number, ratePct: number, years: number) {
  const i = mRate(ratePct), n = years * 12;
  if (target <= 0 || n <= 0) return 0;
  return i === 0 ? target / n : (target * i) / ((Math.pow(1 + i, n) - 1) * (1 + i));
}

/**
 * Retirement: today's monthly expenses grow with inflation until retirement; the corpus
 * must fund those expenses (still rising with inflation) for every year of retirement,
 * withdrawn at the start of each year while the rest earns `postPct`.
 */
export function retirement(o: { age: number; retireAge: number; lifeTo: number; monthlyExpense: number; inflationPct: number; prePct: number; postPct: number; saved: number }) {
  const toRetire = Math.max(0, o.retireAge - o.age);
  const yearsIn = Math.max(0, o.lifeTo - o.retireAge);
  const firstYearExpense = o.monthlyExpense * 12 * Math.pow(1 + o.inflationPct / 100, toRetire);
  const r = o.postPct / 100, g = o.inflationPct / 100;
  const q = (1 + g) / (1 + r);
  const corpus = yearsIn === 0 ? 0 : Math.abs(1 - q) < 1e-9 ? firstYearExpense * yearsIn : firstYearExpense * (1 - Math.pow(q, yearsIn)) / (1 - q);
  const savedThen = o.saved * Math.pow(1 + o.prePct / 100, toRetire);
  const gap = Math.max(0, corpus - savedThen);
  return { corpus, savedThen, gap, monthlySip: sipNeeded(gap, o.prePct, toRetire), monthlyExpenseThen: firstYearExpense / 12, toRetire, yearsIn };
}

/**
 * FIRE: the number is yearly expenses divided by the safe withdrawal rate. Savings and the
 * monthly investment grow at `ratePct`; the target grows with inflation. Finds the first
 * month the savings reach the (inflated) number, up to 60 years out.
 */
export function fire(o: { age: number; monthlyExpense: number; saved: number; monthlyInvest: number; ratePct: number; inflationPct: number; swrPct: number }) {
  const numberToday = o.swrPct > 0 ? (o.monthlyExpense * 12) / (o.swrPct / 100) : Infinity;
  const i = mRate(o.ratePct), inf = o.inflationPct / 100 / 12;
  let bal = o.saved, target = numberToday, month: number | null = bal >= target ? 0 : null;
  const pts: Year[] = [];
  for (let m = 1; m <= 60 * 12 && month === null; m++) {
    bal = (bal + o.monthlyInvest) * (1 + i);
    target = target * (1 + inf);
    if (m % 12 === 0) pts.push({ y: m / 12, inv: Math.min(bal, target), val: bal });
    if (bal >= target) month = m;
  }
  return { numberToday, numberThen: target, month, ageThen: month === null ? null : o.age + month / 12, pts };
}

/** emergency fund: months of essential expenses, what's left to save and how long it takes */
export function emergency(monthlyExpense: number, months: number, saved: number, monthlySaving: number) {
  const target = monthlyExpense * months;
  const gap = Math.max(0, target - saved);
  return { target, gap, monthsToGo: gap === 0 ? 0 : monthlySaving > 0 ? Math.ceil(gap / monthlySaving) : null, coveredMonths: monthlyExpense > 0 ? saved / monthlyExpense : 0 };
}

/** child's education: today's cost inflated to the year it's needed, minus what savings grow to */
export function education(costToday: number, years: number, eduInflationPct: number, ratePct: number, saved: number) {
  const costThen = costToday * Math.pow(1 + eduInflationPct / 100, years);
  const savedThen = saved * Math.pow(1 + ratePct / 100, years);
  const gap = Math.max(0, costThen - savedThen);
  return { costThen, savedThen, gap, monthlySip: sipNeeded(gap, ratePct, years) };
}

/** equated monthly instalment and the year-by-year balance */
export function emi(principal: number, ratePct: number, years: number) {
  const i = mRate(ratePct), n = years * 12;
  const pay = i === 0 ? principal / n : (principal * i * Math.pow(1 + i, n)) / (Math.pow(1 + i, n) - 1);
  let bal = principal, interest = 0;
  const pts: Year[] = [];
  for (let m = 1; m <= n; m++) {
    const int = bal * i;
    interest += int;
    bal = Math.max(0, bal - (pay - int));
    if (m % 12 === 0) pts.push({ y: m / 12, inv: principal - bal, val: principal - bal + interest });
  }
  return { emi: pay, interest, total: pay * n, pts };
}
