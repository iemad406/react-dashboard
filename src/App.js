import './index.css'
import './Header/Header'
import Header from './Header/Header';
import Container from './container/Container';
import StatCard from './Card/Card';
import CardsContainer from './CardContainer/CardContainer';
import {transData} from './Data/transactions';
import {getFreelanceIncomeTotal} from './Incomes/FreeLance/freelance';
import {getSalaryIncomeTotal} from './Incomes/Salary/salary';
import PieChartComponent from './charts/pieChart';
import BarChartComponent from './charts/barChart';
import {getPaymentMethodsStat} from './PaymentMethods/pm';
function App() {
  const income = transData
  .filter(t => t.type === "income")
  .reduce((sum, t) => sum + t.amount, 0);

const expenses = transData
  .filter(t => t.type === "expense")
  .reduce((sum, t) => sum + t.amount, 0);
const balance = income - expenses;
const freeLanceTotalIncome = getFreelanceIncomeTotal(transData);
const salaryTotalIncome = getSalaryIncomeTotal(transData);
const incomeData = [
   { name:"freelance",value:freeLanceTotalIncome},
   {name:"salary",value:salaryTotalIncome}
];
  const paymentData = getPaymentMethodsStat(["Bank Transfer","Credit Card","E-Wallet","Cash"],transData);
  return (
     <>
        <Header />
    
        <Container>
             <CardsContainer>
                <StatCard label="Total Expences" financialValue={income}/>
                <StatCard label="Total Income" financialValue={expenses}/>
                <StatCard label="balance" financialValue={balance}/> 
                <StatCard label="Expense-to-Income Ratio" financialValue={(expenses / income) *100}/> 
             </CardsContainer>
             <div className="flex flex-col gap-6 lg:flex-row lg:items-stretch">
                
                 <PieChartComponent data={incomeData} />
                 <BarChartComponent data={paymentData}/>
             </div>
              <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
      <div className="border-b border-gray-200 px-5 py-4">
        <h2 className="text-sm font-semibold text-gray-700">Details Table</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
          <thead className="bg-gray-50 text-xs font-semibold uppercase tracking-wider text-gray-500">
            <tr>
              <th className="px-6 py-3">ID</th>
              <th className="px-6 py-3">Describtion</th>
              <th className="px-6 py-3">Category</th>
              <th className="px-6 py-3">Type</th>
              <th className="px-6 py-3">Amount</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 bg-white text-gray-700">
            {transData.map((row) => (
              <tr key={row.id} className="transition-colors hover:bg-gray-50">
                <td className="whitespace-nowrap px-6 py-4 font-medium text-gray-900">
                  #{row.id}
                </td>
                <td className="whitespace-nowrap px-6 py-4">{row.description}</td>
                <td className="whitespace-nowrap px-6 py-4">{row.category}</td>
                <td className="whitespace-nowrap px-6 py-4">{row.type}</td>
                <td className="whitespace-nowrap px-6 py-4">
                  {row.amount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
        </Container>
     </>
  );
}

export default App;
