
import { useState } from "react";
import "./App.css";

function App() {
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("10");
  const [tenure, setTenure] = useState("5");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const calculateEMI = (e) => {
    e.preventDefault();

    const principal = Number(amount);
    const annualRate = Number(rate);
    const years = Number(tenure);

    if (!amount || !rate || !tenure) {
      setError("Please fill in all fields.");
      setResult(null);
      return;
    }

    if (
      !Number.isFinite(principal) ||
      !Number.isFinite(annualRate) ||
      !Number.isFinite(years) ||
      principal <= 0 ||
      annualRate < 0 ||
      years <= 0
    ) {
      setError("Please enter valid positive values. Interest rate cannot be negative.");
      setResult(null);
      return;
    }

    if (principal > 1000000000 || annualRate > 100 || years > 50) {
      setError("Please enter a reasonable loan amount, rate, and tenure.");
      setResult(null);
      return;
    }

    const monthlyRate = annualRate / 12 / 100;
    const months = years * 12;

    const emi =
      monthlyRate === 0
        ? principal / months
        : (principal *
            monthlyRate *
            Math.pow(1 + monthlyRate, months)) /
          (Math.pow(1 + monthlyRate, months) - 1);

    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    setError("");
    setResult({
      emi,
      totalInterest,
      totalPayment,
    });
  };

  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <div className="app">
      <header className="header">
        <div className="brand">₹ Loan<span>Wise</span></div>
        <p>Smart Loan Planning</p>
      </header>

      <main className="container">
        <section className="intro">
          <span className="tag">FINANCIAL PLANNING TOOL</span>
          <h1>Loan EMI Calculator</h1>
          <p>Calculate your monthly EMI and plan your finances easily.</p>
        </section>

        <section className="calculator">
          <form onSubmit={calculateEMI} className="form-section">
            <h2>Enter Loan Details</h2>

            <label htmlFor="amount">Loan Amount (₹)</label>
            <input
              id="amount"
              type="number"
              min="1"
              placeholder="Enter loan amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />

            <label htmlFor="rate">Interest Rate (% per year)</label>
            <input
              id="rate"
              type="number"
              min="0"
              max="100"
              step="0.01"
              placeholder="Enter interest rate"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
            />

            <label htmlFor="tenure">Loan Tenure (Years)</label>
            <input
              id="tenure"
              type="number"
              min="1"
              max="50"
              placeholder="Enter tenure in years"
              value={tenure}
              onChange={(e) => setTenure(e.target.value)}
            />

            {error && <p className="error">{error}</p>}

            <button type="submit">Calculate EMI →</button>
          </form>

          <div className="result-section">
            <h2>Your Loan Summary</h2>

            {result ? (
              <>
                <div className="emi-card">
                  <p>Monthly EMI</p>
                  <h3>{formatCurrency(result.emi)}</h3>
                </div>

                <div className="result-row">
                  <span>Total Interest</span>
                  <strong>{formatCurrency(result.totalInterest)}</strong>
                </div>

                <div className="result-row">
                  <span>Total Payment</span>
                  <strong>{formatCurrency(result.totalPayment)}</strong>
                </div>
              </>
            ) : (
              <div className="empty-result">
                <div className="calculator-icon">₹</div>
                <h3>Ready to calculate?</h3>
                <p>Enter your loan details and click Calculate EMI.</p>
              </div>
            )}
          </div>
        </section>

        <footer>
          <p>© 2026 LoanWise. Simple tools for smarter financial decisions.</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
