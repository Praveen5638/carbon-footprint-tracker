'use client';

import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';

// Register ChartJS modules
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface ChartsProps {
  history: Array<{
    createdAt: string;
    totalMonthly: number;
    score: number;
  }>;
  breakdown: {
    transport: number;
    energy: number;
    food: number;
    water: number;
    shopping: number;
  };
}

export function EmissionTrendsChart({ history }: { history: ChartsProps['history'] }) {
  // Prep data (sorted oldest to newest for trend)
  const sortedHistory = [...history].sort((a, b) => 
    new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );

  const labels = sortedHistory.map((h) => {
    const d = new Date(h.createdAt);
    return d.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
  });

  const co2Data = sortedHistory.map((h) => h.totalMonthly);
  const scoreData = sortedHistory.map((h) => h.score);

  const data = {
    labels: labels.length > 0 ? labels : ['No Data'],
    datasets: [
      {
        label: 'Monthly CO₂ (kg)',
        data: co2Data.length > 0 ? co2Data : [0],
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.15)',
        tension: 0.4,
        fill: true,
        yAxisID: 'y',
      },
      {
        label: 'Eco Score',
        data: scoreData.length > 0 ? scoreData : [0],
        borderColor: '#fbbf24',
        backgroundColor: 'transparent',
        borderDash: [5, 5],
        tension: 0.3,
        yAxisID: 'y1',
      }
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: 'rgba(156, 163, 175, 0.9)',
          font: { size: 10, weight: 'bold' as const },
        }
      },
      tooltip: {
        padding: 12,
        borderRadius: 8,
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: 'rgba(156, 163, 175, 0.9)', font: { size: 10 } }
      },
      y: {
        type: 'linear' as const,
        display: true,
        position: 'left' as const,
        grid: { color: 'rgba(16, 185, 129, 0.05)' },
        ticks: { color: 'rgba(156, 163, 175, 0.9)', font: { size: 10 } },
        title: { display: true, text: 'CO₂ (kg)', color: 'rgba(156, 163, 175, 0.8)', font: { size: 10 } }
      },
      y1: {
        type: 'linear' as const,
        display: true,
        position: 'right' as const,
        grid: { drawOnChartArea: false },
        ticks: { color: 'rgba(156, 163, 175, 0.9)', font: { size: 10 } },
        min: 0,
        max: 100,
        title: { display: true, text: 'Eco Score', color: 'rgba(156, 163, 175, 0.8)', font: { size: 10 } }
      }
    }
  };

  return (
    <div className="h-64 sm:h-72 w-full">
      <Line data={data} options={options} />
    </div>
  );
}

export function CategoryBreakdownChart({ breakdown }: { breakdown: ChartsProps['breakdown'] }) {
  const data = {
    labels: ['Transport', 'Energy', 'Food', 'Water', 'Shopping'],
    datasets: [
      {
        data: [
          breakdown.transport,
          breakdown.energy,
          breakdown.food,
          breakdown.water,
          breakdown.shopping
        ],
        backgroundColor: [
          '#10b981', // Transport - green
          '#06b6d4', // Energy - cyan
          '#f59e0b', // Food - amber
          '#3b82f6', // Water - blue
          '#ec4899'  // Shopping - pink
        ],
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right' as const,
        labels: {
          color: 'rgba(156, 163, 175, 0.9)',
          font: { size: 10, weight: 'bold' as const },
          boxWidth: 12,
        }
      },
      tooltip: {
        padding: 10,
        borderRadius: 8,
      }
    },
    cutout: '65%',
  };

  return (
    <div className="h-56 sm:h-64 w-full flex items-center justify-center">
      <Doughnut data={data} options={options} />
    </div>
  );
}
