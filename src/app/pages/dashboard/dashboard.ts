import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit, AfterViewInit {
  // Statistics data
  statistics = {
    totalTickets: 156,
    openIssues: 45,
    resolvedIssues: 98,
    inProgress: 13
  };

  // Dummy data for charts
  issuesByPriority = {
    labels: ['High', 'Medium', 'Low'],
    data: [30, 45, 25]
  };

  issuesTrend = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    created: [15, 25, 20, 30, 28, 35],
    resolved: [10, 20, 25, 22, 30, 28]
  };

  recentActivities = [
    { id: '1001', title: 'Login page not responsive', status: 'In Progress', priority: 'High', date: '2h ago' },
    { id: '1002', title: 'API integration failing', status: 'Open', priority: 'High', date: '3h ago' },
    { id: '1003', title: 'Update documentation', status: 'Resolved', priority: 'Low', date: '5h ago' },
    { id: '1004', title: 'Security vulnerability fix', status: 'In Progress', priority: 'Critical', date: '1d ago' },
    { id: '1005', title: 'Database migration completed', status: 'Resolved', priority: 'Medium', date: '2d ago' },
    { id: '1006', title: 'New feature deployment', status: 'Open', priority: 'Medium', date: '3d ago' },
    { id: '1007', title: 'Performance optimization', status: 'Resolved', priority: 'High', date: '4d ago' },
    { id: '1008', title: 'User feedback analysis', status: 'In Progress', priority: 'Low', date: '5d ago' }
  ];

  ngOnInit() {
  }

  ngAfterViewInit() {
    this.createPriorityChart();
    this.createTrendChart();
  }

  private createPriorityChart() {
    const ctx = document.getElementById('priorityChart') as HTMLCanvasElement;
    new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: this.issuesByPriority.labels,
        datasets: [{
          data: this.issuesByPriority.data,
          backgroundColor: ['#e74a3b', '#f6c23e', '#1cc88a']
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'bottom'
          }
        }
      }
    });
  }

  private createTrendChart() {
    const ctx = document.getElementById('trendChart') as HTMLCanvasElement;
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: this.issuesTrend.labels,
        datasets: [
          {
            label: 'Created Issues',
            data: this.issuesTrend.created,
            borderColor: '#4e73df',
            backgroundColor: 'rgba(78, 115, 223, 0.1)',
            fill: true,
            tension: 0.4
          },
          {
            label: 'Resolved Issues',
            data: this.issuesTrend.resolved,
            borderColor: '#1cc88a',
            backgroundColor: 'rgba(28, 200, 138, 0.1)',
            fill: true,
            tension: 0.4
          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'bottom'
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              color: 'rgba(0, 0, 0, 0.05)'
            }
          },
          x: {
            grid: {
              display: false
            }
          }
        }
      }
    });
  }
}
