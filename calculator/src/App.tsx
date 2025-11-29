import { useState } from "react";
import { evaluateExpression, type CalculatorMode } from "./calculator";
import "./index.css";

const App = () => {
    const [expr, setExpr] = useState("");
    const [result, setResult] = useState("");
    const [mode, setMode] = useState<CalculatorMode>("DEG");
    const [history, setHistory] = useState<string[]>([]);
    const [showHistory, setShowHistory] = useState(false);
    const [theme, setTheme] = useState<"light" | "dark">("light");

    const append = (val: string) => {
        setExpr((prev) => prev + val);
    };

    const clear = () => {
        setExpr("");
        setResult("");
    };

    const calculate = () => {
        try {
            const ans = evaluateExpression(expr, mode);
            setResult(String(ans));

            setHistory((prev) => {
                const updated = [`${expr} = ${ans}`, ...prev];
                return updated.slice(0, 20);
            });

        } catch {
            setResult("Error");
        }
    };

    const scientificButtons = [
        "sin(", "cos(", "tan(", "log(", "ln(", "√(", "x²", "^", "π", "e", "(", ")"
    ];

    return (
        <div className={`container ${theme}`}>
            <div className="top-bar">
                <div className="mode-switch">
                    {["DEG", "RAD", "GRAD"].map((m) => (
                        <button
                            key={m}
                            className={m === mode ? "active-mode" : ""}
                            onClick={() => setMode(m as CalculatorMode)}
                        >
                            {m}
                        </button>
                    ))}
                </div>

                <div className="top-right">
                    <button onClick={() => setShowHistory(!showHistory)}>
                        History
                    </button>
                    <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
                        {theme === "light" ? "🌙" : "☀️"}
                    </button>
                </div>
            </div>

            {showHistory && (
                <div className="history-panel">
                    {history.length === 0 ? (
                        <p>No history yet</p>
                    ) : (
                        history.map((h, i) => <p key={i}>{h}</p>)
                    )}
                </div>
            )}

            <div className="screen">
                <div className="expr">{expr}</div>
                <div className={`result ${result === "Error" ? "error" : ""}`}>
                    {result}
                </div>
            </div>

            <div className="scientific-grid">
                {scientificButtons.map((b) => (
                    <button key={b} onClick={() => append(b)}>
                        {b}
                    </button>
                ))}
            </div>

            <div className="keypad">
                {["7", "8", "9", "/",
                  "4", "5", "6", "*",
                  "1", "2", "3", "-",
                  "0", ".", "C", "+"].map((b) => (
                    <button
                        key={b}
                        onClick={() => (b === "C" ? clear() : append(b))}
                    >
                        {b}
                    </button>
                ))}
                <button className="equals" onClick={calculate}>=</button>
            </div>
        </div>
    );
};

export default App;