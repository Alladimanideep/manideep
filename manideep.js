import React, { useState, useEffect } from "react";

const sectors = [
  "Conglomerate",
  "IT",
  "Banking",
  "Automobile",
  "Pharmaceutical",
  "Energy",
  "FMCG",
  "Infrastructure",
  "Telecom",
];

const StockPortfolio = () => {
  const [portfolio, setPortfolio] = useState([
    {
      id: 1,
      name: "Reliance Industries",
      symbol: "RELIANCE",
      quantity: 15,
      avgPrice: 2450,
      currentPrice: 2785,
      sector: "Conglomerate",
    },
    {
      id: 2,
      name: "Infosys",
      symbol: "INFY",
      quantity: 25,
      avgPrice: 1420,
      currentPrice: 1550,
      sector: "IT",
    },
    {
      id: 3,
      name: "HDFC Bank",
      symbol: "HDFCBANK",
      quantity: 20,
      avgPrice: 1520,
      currentPrice: 1450,
      sector: "Banking",
    },
    {
      id: 4,
      name: "Tata Motors",
      symbol: "TATAMOTORS",
      quantity: 50,
      avgPrice: 480,
      currentPrice: 620,
      sector: "Automobile",
    },
  ]);

  const [totalInvestment, setTotalInvestment] = useState(0);
  const [currentValue, setCurrentValue] = useState(0);
  const [pnl, setPnl] = useState(0);
  const [pnlPercentage, setPnlPercentage] = useState(0);
  const [aiInsights, setAiInsights] = useState("");
  const [loading, setLoading] = useState(false);

  // Form state for adding new stock
  const [newStock, setNewStock] = useState({
    name: "",
    symbol: "",
    quantity: "",
    avgPrice: "",
    currentPrice: "",
    sector: "",
  });

  const [formError, setFormError] = useState("");

  // Calculate portfolio metrics whenever portfolio changes
  useEffect(() => {
    let inv = 0;
    let val = 0;

    portfolio.forEach((stock) => {
      inv += stock.quantity * stock.avgPrice;
      val += stock.quantity * stock.currentPrice;
    });

    setTotalInvestment(inv);
    setCurrentValue(val);
    setPnl(val - inv);
    setPnlPercentage(inv === 0 ? 0 : ((val - inv) / inv) * 100);
  }, [portfolio]);

  // Generate AI insights (simulated)
  const generateInsights = () => {
    setLoading(true);
    setAiInsights("");

    setTimeout(() => {
      const insights = `
Portfolio Analysis:
- Your portfolio is showing a ${
        pnl >= 0 ? "positive" : "negative"
      } return of ₹${Math.abs(pnl).toLocaleString("en-IN")} (${pnlPercentage.toFixed(
        2
      )}%)
- Consider rebalancing: Your IT and Banking sectors are underperforming relative to Automobile and Conglomerate.
- Market Outlook: Indian markets are showing strength in auto and industrial sectors.
- Recommendation: Hold RELIANCE and TATAMOTORS, consider averaging INFY on dips below ₹1500.
      `;
      setAiInsights(insights.trim());
      setLoading(false);
    }, 1500);
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewStock((prev) => ({ ...prev, [name]: value }));
  };

  // Validate and add new stock
  const addStock = () => {
    setFormError("");

    // Trim inputs
    const name = newStock.name.trim();
    const symbol = newStock.symbol.trim().toUpperCase();
    const sector = newStock.sector;

    // Validate fields
    if (!name || !symbol || !sector) {
      setFormError("Please fill in all fields.");
      return;
    }

    const quantity = Number(newStock.quantity);
    const avgPrice = Number(newStock.avgPrice);
    const currentPrice = Number(newStock.currentPrice);

    if (
      isNaN(quantity) ||
      isNaN(avgPrice) ||
      isNaN(currentPrice) ||
      quantity <= 0 ||
      avgPrice <= 0 ||
      currentPrice <= 0
    ) {
      setFormError(
        "Quantity, Average Price, and Current Price must be positive numbers."
      );
      return;
    }

    // Check for duplicate symbol
    if (portfolio.some((stock) => stock.symbol === symbol)) {
      setFormError("Stock with this symbol already exists in your portfolio.");
      return;
    }

    // Add new stock
    const newEntry = {
      id: portfolio.length ? portfolio[portfolio.length - 1].id + 1 : 1,
      name,
      symbol,
      quantity,
      avgPrice,
      currentPrice,
      sector,
    };

    setPortfolio((prev) => [...prev, newEntry]);

    // Reset form
    setNewStock({
      name: "",
      symbol: "",
      quantity: "",
      avgPrice: "",
      currentPrice: "",
      sector: "",
    });
  };

  // Helper to color P&L text
  const getStockColor = (stockPnl) => {
    return stockPnl >= 0 ? "green" : "red";
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #dbeafe 0%, #6366f1 100%)",
        padding: "2rem",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        color: "#1e293b",
      }}
    >
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <header style={{ marginBottom: "2rem" }}>
          <h1 style={{ fontSize: "2.5rem", fontWeight: "700" }}>
            Indian Stock Portfolio Tracker
          </h1>
          <p style={{ fontSize: "1.1rem", color: "#475569" }}>
            Track your investments with AI-powered insights
          </p>
        </header>

        {/* Portfolio Summary */}
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "1rem",
            marginBottom: "2rem",
          }}
        >
          <div
            style={{
              background: "white",
              borderRadius: 8,
              padding: "1rem",
              boxShadow: "0 2px 8px rgb(0 0 0 / 0.1)",
            }}
          >
            <h2 style={{ fontSize: "1rem", fontWeight: "600", marginBottom: 4 }}>
              Total Investment
            </h2>
            <p style={{ fontSize: "1.5rem", fontWeight: "700" }}>
              ₹{totalInvestment.toLocaleString("en-IN")}
            </p>
          </div>

          <div
            style={{
              background: "white",
              borderRadius: 8,
              padding: "1rem",
              boxShadow: "0 2px 8px rgb(0 0 0 / 0.1)",
            }}
          >
            <h2 style={{ fontSize: "1rem", fontWeight: "600", marginBottom: 4 }}>
              Current Value
            </h2>
            <p style={{ fontSize: "1.5rem", fontWeight: "700" }}>
              ₹{currentValue.toLocaleString("en-IN")}
            </p>
          </div>

          <div
            style={{
              background: "white",
              borderRadius: 8,
              padding: "1rem",
              boxShadow: "0 2px 8px rgb(0 0 0 / 0.1)",
            }}
          >
            <h2 style={{ fontSize: "1rem", fontWeight: "600", marginBottom: 4 }}>
              Profit / Loss
            </h2>
            <p
              style={{
                fontSize: "1.5rem",
                fontWeight: "700",
                color: getStockColor(pnl),
              }}
            >
              ₹{Math.abs(pnl).toLocaleString("en-IN")} ({pnlPercentage.toFixed(2)}%)
            </p>
          </div>
        </section>

        {/* Add New Stock Form */}
        <section
          style={{
            background: "white",
            borderRadius: 8,
            padding: "1.5rem",
            marginBottom: "2rem",
            boxShadow: "0 2px 8px rgb(0 0 0 / 0.1)",
          }}
        >
          <h2 style={{ fontSize: "1.5rem", fontWeight: "700", marginBottom: "1rem" }}>
            Add New Stock to Portfolio
          </h2>
          <p style={{ marginBottom: "1rem", color: "#475569" }}>
            Enter details of the stock you want to add
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "1rem",
              marginBottom: "1rem",
            }}
          >
            <div>
              <label htmlFor="name" style={{ fontWeight: "600" }}>
                Stock Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={newStock.name}
                onChange={handleInputChange}
                placeholder="e.g. Tata Steel"
                style={{
                  width: "100%",
                  padding: "0.5rem",
                  borderRadius: 4,
                  border: "1px solid #cbd5e1",
                  marginTop: 4,
                }}
              />
            </div>

            <div>
              <label htmlFor="symbol" style={{ fontWeight: "600" }}>
                Symbol
              </label>
              <input
                id="symbol"
                name="symbol"
                type="text"
                value={newStock.symbol}
                onChange={handleInputChange}
                placeholder="e.g. TATASTEEL"
                style={{
                  width: "100%",
                  padding: "0.5rem",
                  borderRadius: 4,
                  border: "1px solid #cbd5e1",
                  marginTop: 4,
                  textTransform: "uppercase",
                }}
              />
            </div>

            <div>
              <label htmlFor="sector" style={{ fontWeight: "600" }}>
                Sector
              </label>
              <select
                id="sector"
                name="sector"
                value={newStock.sector}
                onChange={handleInputChange}
                style={{
                  width: "100%",
                  padding: "0.5rem",
                  borderRadius: 4,
                  border: "1px solid #cbd5e1",
                  marginTop: 4,
                }}
              >
                <option value="">Select sector</option>
                {sectors.map((sector) => (
                  <option key={sector} value={sector}>
                    {sector}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "1rem",
              marginBottom: "1rem",
            }}
          >
            <div>
              <label htmlFor="quantity" style={{ fontWeight: "600" }}>
                Quantity
              </label>
              <input
                id="quantity"
                name="quantity"
                type="number"
                min="1"
                value={newStock.quantity}
                onChange={handleInputChange}
                placeholder="e.g. 100"
                style={{
                  width: "100%",
                  padding: "0.5rem",
                  borderRadius: 4,
                  border: "1px solid #cbd5e1",
                  marginTop: 4,
                }}
              />
            </div>

            <div>
              <label htmlFor="avgPrice" style={{ fontWeight: "600" }}>
                Average Price (₹)
              </label>
              <input
                id="avgPrice"
                name="avgPrice"
                type="number"
                min="0.01"
                step="0.01"
                value={newStock.avgPrice}
                onChange={handleInputChange}
                placeholder="e.g. 500"
                style={{
                  width: "100%",
                  padding: "0.5rem",
                  borderRadius: 4,
                  border: "1px solid #cbd5e1",
                  marginTop: 4,
                }}
              />
            </div>

            <div>
              <label htmlFor="currentPrice" style={{ fontWeight: "600" }}>
                Current Price (₹)
              </label>
              <input
                id="currentPrice"
                name="currentPrice"
                type="number"
                min="0.01"
                step="0.01"
                value={newStock.currentPrice}
                onChange={handleInputChange}
                placeholder="e.g. 520"
                style={{
                  width: "100%",
                  padding: "0.5rem",
                  borderRadius: 4,
                  border: "1px solid #cbd5e1",
                  marginTop: 4,
                }}
              />
            </div>
          </div>

          {formError && (
            <p style={{ color: "red", marginBottom: "1rem", fontWeight: "600" }}>
              {formError}
            </p>
          )}

          <button
            onClick={addStock}
            style={{
              backgroundColor: "#4f46e5",
              color: "white",
              padding: "0.75rem 1.5rem",
              borderRadius: 6,
              border: "none",
              cursor: "pointer",
              fontWeight: "700",
              fontSize: "1rem",
            }}
          >
            Add Stock
          </button>
        </section>

        {/* Portfolio Holdings */}
        <section
          style={{
            background: "white",
            borderRadius: 8,
            padding: "1rem",
            boxShadow: "0 2px 8px rgb(0 0 0 / 0.1)",
            marginBottom: "2rem",
            overflowX: "auto",
          }}
        >
          <h2 style={{ fontSize: "1.5rem", fontWeight: "700", marginBottom: "1rem" }}>
            Your Portfolio Holdings
          </h2>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              minWidth: 600,
            }}
          >
            <thead>
              <tr style={{ borderBottom: "2px solid #e2e8f0" }}>
                <th style={{ textAlign: "left", padding: "0.75rem" }}>Stock</th>
                <th style={{ textAlign: "right", padding: "0.75rem" }}>Quantity</th>
                <th style={{ textAlign: "right", padding: "0.75rem" }}>Avg Price</th>
                <th style={{ textAlign: "right", padding: "0.75rem" }}>
                  Current Price
                </th>
                <th style={{ textAlign: "right", padding: "0.75rem" }}>Invested</th>
                <th style={{ textAlign: "right", padding: "0.75rem" }}>
                  Current Value
                </th>
                <th style={{ textAlign: "right", padding: "0.75rem" }}>P&L</th>
              </tr>
            </thead>
            <tbody>
              {portfolio.map((stock) => {
                const stockPnl =
                  (stock.currentPrice - stock.avgPrice) * stock.quantity;
                const stockPnlPercentage =
                  ((stock.currentPrice - stock.avgPrice) / stock.avgPrice) * 100;

                return (
                  <tr
                    key={stock.id}
                    style={{
                      borderBottom: "1px solid #e2e8f0",
                      backgroundColor: "#f9fafb",
                    }}
                  >
                    <td style={{ padding: "0.75rem" }}>
                      <div style={{ fontWeight: "600" }}>{stock.name}</div>
                      <div style={{ fontSize: "0.85rem", color: "#64748b" }}>
                        {stock.symbol} · {stock.sector}
                      </div>
                    </td>
                    <td style={{ padding: "0.75rem", textAlign: "right" }}>
                      {stock.quantity}
                    </td>
                    <td style={{ padding: "0.75rem", textAlign: "right" }}>
                      ₹{stock.avgPrice.toLocaleString("en-IN")}
                    </td>
                    <td style={{ padding: "0.75rem", textAlign: "right" }}>
                      ₹{stock.currentPrice.toLocaleString("en-IN")}
                    </td>
                    <td style={{ padding: "0.75rem", textAlign: "right" }}>
                      ₹{(stock.quantity * stock.avgPrice).toLocaleString("en-IN")}
                    </td>
                    <td style={{ padding: "0.75rem", textAlign: "right" }}>
                      ₹{(stock.quantity * stock.currentPrice).toLocaleString("en-IN")}
                    </td>
                    <td
                      style={{
                        padding: "0.75rem",
                        textAlign: "right",
                        fontWeight: "700",
                        color: getStockColor(stockPnl),
                      }}
                    >
                      ₹{Math.abs(stockPnl).toLocaleString("en-IN")} (
                      {stockPnlPercentage.toFixed(1)}%)
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>

        {/* AI Insights Section */}
        <section
          style={{
            background: "white",
            borderRadius: 8,
            padding: "1rem",
            boxShadow: "0 2px 8px rgb(0 0 0 / 0.1)",
            marginBottom: "2rem",
          }}
        >
          <h2 style={{ fontSize: "1.5rem", fontWeight: "700", marginBottom: "1rem" }}>
            AI Insights
          </h2>
          <button
            onClick={generateInsights}
            disabled={loading}
            style={{
              backgroundColor: "#4f46e5",
              color: "white",
              padding: "0.5rem 1.25rem",
              borderRadius: 6,
              border: "none",
              cursor: loading ? "not-allowed" : "pointer",
              fontWeight: "700",
              fontSize: "1rem",
              marginBottom: "1rem",
            }}
          >
            {loading ? "Generating..." : "Generate AI Insights"}
          </button>
          <pre
            style={{
              background: "#f1f5f9",
              padding: "1rem",
              borderRadius: 6,
              fontSize: "1rem",
              color: "#334155",
              minHeight: "100px",
              whiteSpace: "pre-wrap",
            }}
          >
            {aiInsights}
          </pre>
        </section>
      </div>
    </div>
  );
};

export default StockPortfolio;