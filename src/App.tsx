import { Layout } from './components/layout/Layout';
import { SummaryCards } from './components/dashboard/SummaryCards';
import { DashboardCharts } from './components/dashboard/DashboardCharts';
import { Insights } from './components/dashboard/Insights';
import { Transactions } from './components/transactions/Transactions';

function App() {
  return (
    <Layout>
      <div className="flex flex-col gap-6 sm:gap-8">
        <SummaryCards />
        <DashboardCharts />
        <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
          <div className="md:col-span-2 lg:col-span-3">
            <Transactions />
          </div>
          <div className="md:col-span-1 min-h-[400px]">
            <Insights />
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default App;
