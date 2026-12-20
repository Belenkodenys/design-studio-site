import { calcSessionOk, calcConfigured } from "../../lib/calc-gate";
import CostCalculator from "./CostCalculator";
import "./calc.css";

export const dynamic = "force-dynamic";

export const metadata = {
  title: { absolute: "Калькулятор себестоимости" },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  alternates: { canonical: null },
};

export default async function CalcPage({ searchParams }) {
  const ok = await calcSessionOk();
  if (ok) return <CostCalculator />;
  const sp = await searchParams;
  const error = sp?.e === "1";
  return (
    <main className="calc-gate">
      <form method="POST" action="/api/calc/login" className="calc-gate-form" autoComplete="off">
        <div className="calc-gate-logo">BELENKO</div>
        <label htmlFor="calc-pass">Пароль</label>
        <input id="calc-pass" name="password" type="password" autoFocus required />
        {error && <p className="calc-gate-error">Неверный пароль</p>}
        {!calcConfigured() && <p className="calc-gate-error">Пароль не задан на сервере (CALC_PASSWORD)</p>}
        <button type="submit">Войти</button>
      </form>
    </main>
  );
}
