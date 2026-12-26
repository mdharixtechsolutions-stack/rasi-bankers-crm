/**
 * Pledge360 EMI & Interest Amortization Calculator
 * Generates standard reducing-balance EMI installments for EMI-type gold loans
 */

export function calculateMonthlyEmi(principal, monthlyRatePercent, tenureMonths) {
  const P = Math.max(0, Number(principal) || 0);
  const n = Math.max(1, Math.round(Number(tenureMonths) || 12));
  const r = Math.max(0, Number(monthlyRatePercent) || 0) / 100;

  if (P <= 0) return 0;
  if (r <= 0) return Math.round(P / n);

  const factor = Math.pow(1 + r, n);
  const emi = (P * r * factor) / (factor - 1);
  return Math.round(emi);
}

export function buildEmiSchedule({
  principal,
  monthlyRatePercent,
  tenureMonths = 12,
  startDate = new Date().toISOString().split('T')[0],
  paidCount = 0
}) {
  const P = Math.max(0, Number(principal) || 0);
  const n = Math.max(1, Math.min(60, Math.round(Number(tenureMonths) || 12)));
  const r = Math.max(0, Number(monthlyRatePercent) || 0) / 100;
  const emi = calculateMonthlyEmi(P, monthlyRatePercent, n);

  const startIso = String(startDate || new Date().toISOString().split('T')[0]).slice(0, 10);
  const [startYear, startMonth, startDay] = startIso.split('-').map(Number);
  let balance = P;
  const schedule = [];

  for (let i = 1; i <= n; i++) {
    const monthIndex = startMonth - 1 + i;
    const dueYear = startYear + Math.floor(monthIndex / 12);
    const dueMonth = ((monthIndex % 12) + 12) % 12;
    const maxDay = new Date(Date.UTC(dueYear, dueMonth + 1, 0)).getUTCDate();
    const dueDateStr = `${dueYear}-${String(dueMonth + 1).padStart(2, '0')}-${String(Math.min(startDay, maxDay)).padStart(2, '0')}`;

    const interestPart = Math.round(balance * r);
    let principalPart = i === n ? Math.round(balance) : Math.max(0, emi - interestPart);
    if (principalPart > balance) principalPart = Math.round(balance);
    const installmentTotal = i === n ? principalPart + interestPart : emi;
    balance = Math.max(0, Math.round(balance - principalPart));

    schedule.push({
      installment_no: i,
      due_date: dueDateStr,
      emi_amount: installmentTotal,
      principal_component: principalPart,
      interest_component: interestPart,
      closing_balance: balance,
      status: i <= paidCount ? 'paid' : 'pending',
      paid_date: i <= paidCount ? dueDateStr : null,
      receipt_no: null
    });
  }

  return {
    emi_amount: emi,
    tenure_months: n,
    total_payable: schedule.reduce((s, row) => s + row.emi_amount, 0),
    total_interest: schedule.reduce((s, row) => s + row.interest_component, 0),
    schedule
  };
}
