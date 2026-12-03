export const DEFAULT_INPUTS = Object.freeze({startAmount:100000, monthlyContribution:0, annualReturn:6, annualInflation:2,currentAge:50,retirementAge:70,desiredExtraIncome:24000,bufferPercentage:0});
export const CURRENCIES = Object.freeze({EUR:'Euro (€)',GBP:'British pound (£)',CHF:'Swiss franc',SEK:'Swedish krona',DKK:'Danish krone',NOK:'Norwegian krone',PLN:'Polish zloty'});
export const LIMITS = Object.freeze({startAmount:[0,1e12],monthlyContribution:[0,1e9],annualReturn:[-99,30],annualInflation:[-10,30],currentAge:[18,100],retirementAge:[18,100],desiredExtraIncome:[0,1e10],bufferPercentage:[0,100]});
export function validateInputs(inputs){
  const errors={};
  for(const [key,[min,max]] of Object.entries(LIMITS)){
    const n=inputs[key];
    if(!Number.isFinite(n)||n<min||n>max) errors[key]=`Enter a number from ${min.toLocaleString('en-IE')} to ${max.toLocaleString('en-IE')}.`;
    else if(key.endsWith('Age')&&!Number.isInteger(n)) errors[key]='Enter a whole age in years.';
  }
  if(!errors.currentAge&&!errors.retirementAge&&inputs.retirementAge<inputs.currentAge) errors.retirementAge='Retirement age must be at least your current age.';
  return errors;
}
export function calculateRetirementData(inputs){
  const errors=validateInputs(inputs); if(Object.keys(errors).length) throw new RangeError(Object.values(errors).join(' '));
  const {startAmount,monthlyContribution,annualReturn,annualInflation,currentAge,retirementAge,desiredExtraIncome,bufferPercentage}=inputs;
  const years=retirementAge-currentAge;
  const monthlyRate=Math.expm1(Math.log1p(annualReturn/100)/12);
  let nominal=startAmount;
  const chartData=[{yearIndex:0,age:currentAge,nominalBalance:nominal,realBalance:nominal}];
  for(let y=1;y<=years;y++){
    for(let m=0;m<12;m++) nominal=nominal*(1+monthlyRate)+monthlyContribution;
    chartData.push({yearIndex:y,age:currentAge+y,nominalBalance:nominal,realBalance:nominal/(1+annualInflation/100)**y});
  }
  const inflationFactor=(1+annualInflation/100)**years;
  const bufferedIncome=desiredExtraIncome*(1+bufferPercentage/100);
  const requiredIncomeRetirement=bufferedIncome*inflationFactor;
  return {years,nominalFinal:nominal,realFinal:nominal/inflationFactor,requiredIncomeRetirement,requiredMonthlyIncome:requiredIncomeRetirement/12,increaseVsToday:desiredExtraIncome>0?requiredIncomeRetirement/desiredExtraIncome-1:null,capitalIncomeRatio:requiredIncomeRetirement>0?nominal/requiredIncomeRetirement:null,chartData};
}
export function formatCurrency(value,currency='EUR',compact=false){
 if(!Object.hasOwn(CURRENCIES,currency)) throw new RangeError('Unsupported currency');
 return new Intl.NumberFormat('en-IE',{style:'currency',currency,currencyDisplay:currency==='EUR'||currency==='GBP'?'symbol':'code',maximumFractionDigits:compact?1:0,minimumFractionDigits:0,...(compact?{notation:'compact'}:{})}).format(value);
}
export function formatNumber(value,decimals=1){return new Intl.NumberFormat('en-IE',{maximumFractionDigits:decimals,minimumFractionDigits:decimals}).format(value);}
