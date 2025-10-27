import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Progress } from "./ui/progress";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Slider } from "./ui/slider";
import { HelpCircle, ChevronRight, ChevronLeft, Home, PiggyBank, Calendar, Percent } from "lucide-react";

interface MortgageData {
  propertyValue: string;
  deposit: string;
  mortgageTerm: number;
  interestRate: string;
  mortgageType: string;
}

export function MortgageCalculator() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<MortgageData>({
    propertyValue: "",
    deposit: "",
    mortgageTerm: 25,
    interestRate: "4.5",
    mortgageType: "repayment"
  });

  const totalSteps = 4;
  const progress = (step / totalSteps) * 100;

  const updateData = (field: keyof MortgageData, value: string | number) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const calculateMortgage = () => {
    const propertyValue = parseFloat(data.propertyValue) || 0;
    const deposit = parseFloat(data.deposit) || 0;
    const loanAmount = propertyValue - deposit;
    const monthlyRate = parseFloat(data.interestRate) / 100 / 12;
    const numberOfPayments = data.mortgageTerm * 12;

    if (data.mortgageType === "repayment") {
      const monthlyPayment = loanAmount * 
        (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / 
        (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
      return {
        monthly: monthlyPayment,
        total: monthlyPayment * numberOfPayments,
        loanAmount
      };
    } else {
      const monthlyPayment = loanAmount * monthlyRate;
      return {
        monthly: monthlyPayment,
        total: (monthlyPayment * numberOfPayments) + loanAmount,
        loanAmount
      };
    }
  };

  const results = calculateMortgage();
  const depositPercentage = data.propertyValue && data.deposit 
    ? ((parseFloat(data.deposit) / parseFloat(data.propertyValue)) * 100).toFixed(1)
    : "0";

  return (
    <TooltipProvider>
      <Card className="shadow-xl border-emerald-200">
        <CardHeader className="bg-emerald-600 text-white rounded-t-lg">
          <CardTitle>Your Mortgage Calculator</CardTitle>
          <CardDescription className="text-emerald-50">
            Step {step} of {totalSteps}
          </CardDescription>
          <Progress value={progress} className="mt-4 bg-emerald-700" />
        </CardHeader>

        <CardContent className="p-6 md:p-8">
          {/* Step 1: Property Value */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-emerald-100 rounded-full">
                  <Home className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-emerald-900">Property Value</h3>
                  <p className="text-sm text-emerald-700">How much does the property cost?</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label htmlFor="propertyValue">Property Price</Label>
                  <Tooltip>
                    <TooltipTrigger>
                      <HelpCircle className="w-4 h-4 text-emerald-600" />
                    </TooltipTrigger>
                    <TooltipContent className="max-w-xs">
                      <p>This is the total purchase price of the property you want to buy.</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">£</span>
                  <Input
                    id="propertyValue"
                    type="number"
                    placeholder="e.g., 300000"
                    value={data.propertyValue}
                    onChange={(e) => updateData("propertyValue", e.target.value)}
                    className="pl-8"
                  />
                </div>
                {data.propertyValue && (
                  <p className="text-sm text-emerald-700">
                    Property value: £{parseFloat(data.propertyValue).toLocaleString()}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Step 2: Deposit */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-emerald-100 rounded-full">
                  <PiggyBank className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-emerald-900">Your Deposit</h3>
                  <p className="text-sm text-emerald-700">How much can you put down upfront?</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label htmlFor="deposit">Deposit Amount</Label>
                  <Tooltip>
                    <TooltipTrigger>
                      <HelpCircle className="w-4 h-4 text-emerald-600" />
                    </TooltipTrigger>
                    <TooltipContent className="max-w-xs">
                      <p>The deposit is the amount you pay upfront. A larger deposit typically means lower monthly payments and better interest rates.</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">£</span>
                  <Input
                    id="deposit"
                    type="number"
                    placeholder="e.g., 30000"
                    value={data.deposit}
                    onChange={(e) => updateData("deposit", e.target.value)}
                    className="pl-8"
                  />
                </div>
                {data.deposit && data.propertyValue && (
                  <div className="bg-emerald-50 p-4 rounded-lg space-y-2">
                    <p className="text-sm text-emerald-700">
                      Deposit: £{parseFloat(data.deposit).toLocaleString()} ({depositPercentage}% of property value)
                    </p>
                    <p className="text-sm text-emerald-700">
                      Amount to borrow: £{(parseFloat(data.propertyValue) - parseFloat(data.deposit)).toLocaleString()}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 3: Mortgage Term */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-emerald-100 rounded-full">
                  <Calendar className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-emerald-900">Mortgage Length</h3>
                  <p className="text-sm text-emerald-700">How long do you want to repay over?</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Label>Repayment Period</Label>
                  <Tooltip>
                    <TooltipTrigger>
                      <HelpCircle className="w-4 h-4 text-emerald-600" />
                    </TooltipTrigger>
                    <TooltipContent className="max-w-xs">
                      <p>This is how many years you'll take to repay the mortgage. Longer terms mean lower monthly payments but more interest paid overall.</p>
                    </TooltipContent>
                  </Tooltip>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl text-emerald-900">{data.mortgageTerm} years</span>
                  </div>
                  <Slider
                    value={[data.mortgageTerm]}
                    onValueChange={([value]) => updateData("mortgageTerm", value)}
                    min={5}
                    max={40}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>5 years</span>
                    <span>40 years</span>
                  </div>
                </div>

                <div className="bg-emerald-50 p-4 rounded-lg">
                  <p className="text-sm text-emerald-700">
                    You'll make {data.mortgageTerm * 12} monthly payments
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Interest Rate & Mortgage Type */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-emerald-100 rounded-full">
                  <Percent className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-emerald-900">Interest & Repayment Type</h3>
                  <p className="text-sm text-emerald-700">Choose your mortgage details</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Label htmlFor="interestRate">Interest Rate</Label>
                    <Tooltip>
                      <TooltipTrigger>
                        <HelpCircle className="w-4 h-4 text-emerald-600" />
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs">
                        <p>The interest rate is what the lender charges you to borrow money. This is typically provided by your lender.</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <div className="relative">
                    <Input
                      id="interestRate"
                      type="number"
                      step="0.1"
                      placeholder="e.g., 4.5"
                      value={data.interestRate}
                      onChange={(e) => updateData("interestRate", e.target.value)}
                      className="pr-8"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">%</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Label htmlFor="mortgageType">Repayment Type</Label>
                    <Tooltip>
                      <TooltipTrigger>
                        <HelpCircle className="w-4 h-4 text-emerald-600" />
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs">
                        <p><strong>Repayment:</strong> You pay back both the loan and interest each month. At the end, you own the property.<br/><br/>
                        <strong>Interest-only:</strong> You only pay the interest each month. You'll need to repay the full loan amount at the end.</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <Select value={data.mortgageType} onValueChange={(value) => updateData("mortgageType", value)}>
                    <SelectTrigger id="mortgageType">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="repayment">Repayment Mortgage</SelectItem>
                      <SelectItem value="interest-only">Interest-Only Mortgage</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-sm text-gray-600">
                    {data.mortgageType === "repayment" 
                      ? "You'll pay back both the loan and interest monthly" 
                      : "You'll only pay interest monthly, with the full loan due at the end"}
                  </p>
                </div>
              </div>

              {/* Results Summary */}
              <div className="mt-8 space-y-4">
                <div className="bg-gradient-to-br from-emerald-600 to-teal-600 text-white p-6 rounded-lg">
                  <p className="text-sm opacity-90 mb-2">Your estimated monthly payment</p>
                  <p className="text-4xl">£{results.monthly.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
                  <p className="text-sm opacity-90 mt-1">per month</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-emerald-50 p-4 rounded-lg">
                    <p className="text-sm text-emerald-700 mb-1">Amount to borrow</p>
                    <p className="text-xl text-emerald-900">£{results.loanAmount.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
                  </div>
                  <div className="bg-emerald-50 p-4 rounded-lg">
                    <p className="text-sm text-emerald-700 mb-1">Total to repay</p>
                    <p className="text-xl text-emerald-900">£{results.total.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
                  </div>
                  <div className="bg-emerald-50 p-4 rounded-lg">
                    <p className="text-sm text-emerald-700 mb-1">Total interest</p>
                    <p className="text-xl text-emerald-900">£{(results.total - results.loanAmount).toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
                  </div>
                </div>

                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                  <p className="text-sm text-blue-900">
                    <strong>Please note:</strong> This is an estimate only. Your actual monthly payment may vary based on your specific circumstances and lender terms.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t">
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={step === 1}
              className="border-emerald-600 text-emerald-600 hover:bg-emerald-50"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>

            {step < totalSteps ? (
              <Button
                onClick={nextStep}
                className="bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                Next Step
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={() => setStep(1)}
                variant="outline"
                className="border-emerald-600 text-emerald-600 hover:bg-emerald-50"
              >
                Start Over
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </TooltipProvider>
  );
}
