import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';
import { MoreHorizontal } from 'lucide-react';
import { useAppContext } from '../../hooks/useAppContext';

ChartJS.register(ArcElement, Tooltip, Legend);

const data = {
  labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
  datasets: [
    {
      label: '# of Votes',
      data: [12, 19, 3, 5, 2, 3],
      backgroundColor: [
        'rgba(255, 99, 132, 0.2)',
        'rgba(54, 162, 235, 0.2)',
        'rgba(255, 206, 86, 0.2)',
        'rgba(75, 192, 192, 0.2)',
        'rgba(153, 102, 255, 0.2)',
        'rgba(255, 159, 64, 0.2)',
      ],
      borderColor: [
        'rgba(255, 99, 132, 1)',
        'rgba(54, 162, 235, 1)',
        'rgba(255, 206, 86, 1)',
        'rgba(75, 192, 192, 1)',
        'rgba(153, 102, 255, 1)',
        'rgba(255, 159, 64, 1)',
      ],
      borderWidth: 1,
    },
  ],
};


const VotesPieChart: React.FC = () => {
  const { isDarkMode } = useAppContext();

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: isDarkMode ? 'white' : '#1F243A',
          font: {
            size: 14
          }
        }
      },
    },
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md col-span-12 xl:col-span-8">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="text-lg font-bold text-custom-text-dark dark:text-white">Votes Distribution</h3>
          <p className="text-sm text-custom-text-light dark:text-slate-400">A breakdown of votes by color.</p>
        </div>
        <button className="text-gray-400 hover:text-gray-600 dark:hover:text-white">
            <MoreHorizontal size={20} />
        </button>
      </div>
      <div className="h-80 relative">
        <Pie data={data} options={options} />
      </div>
    </div>
  );
};

export default VotesPieChart;