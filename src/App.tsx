import { MortgageCalculator } from "./components/MortgageCalculator";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <header className="text-center mb-8">
          <h1 className="text-emerald-900 mb-2">Lloyds Mortgage Calculator</h1>
          <p className="text-emerald-700">Calculate your monthly mortgage payments in simple steps</p>
        </header>
        <MortgageCalculator />
      </div>
    </div>
  );
}
