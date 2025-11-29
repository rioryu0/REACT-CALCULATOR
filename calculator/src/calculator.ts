// calculator.ts

export type CalculatorMode = "DEG" | "RAD" | "GRAD";

// Convert angle based on mode
function convertAngle(x: number, mode: CalculatorMode) {
    if (mode === "DEG") return x * (Math.PI / 180);
    if (mode === "GRAD") return x * (Math.PI / 200);
    return x; // RAD
}

// Main evaluator
export function evaluateExpression(expr: string, mode: CalculatorMode): number {
    try {
        let input = expr;

        // Replace constants
        input = input.replace(/π/g, "Math.PI");
        input = input.replace(/e/g, "Math.E");

        // Replace functions
        input = input.replace(/√\(/g, "Math.sqrt(");
        input = input.replace(/x²/g, "**2");
        input = input.replace(/\^/g, "**");

        // Replace trig functions and convert degree/grad
        input = input.replace(/sin\((.*?)\)/g, (_, inside) => {
            return `Math.sin(${convertAngle(Number(inside), mode)})`;
        });

        input = input.replace(/cos\((.*?)\)/g, (_, inside) => {
            return `Math.cos(${convertAngle(Number(inside), mode)})`;
        });

        input = input.replace(/tan\((.*?)\)/g, (_, inside) => {
            return `Math.tan(${convertAngle(Number(inside), mode)})`;
        });

        input = input.replace(/log\(/g, "Math.log10(");
        input = input.replace(/ln\(/g, "Math.log(");

        const result = eval(input);
        if (isNaN(result)) throw new Error("Bad input");
        return result;

    } catch {
        throw new Error("Error");
    }
}