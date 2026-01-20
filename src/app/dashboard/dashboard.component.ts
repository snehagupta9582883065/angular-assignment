import { Component, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

interface StatCard {
    title: string;
    value: string;
    change: string;
    isPositive: boolean;
    period: string;
    iconType: 'users' | 'orders' | 'revenue' | 'customers';
}

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements AfterViewInit {
    @ViewChild('revenueChart') revenueChartRef!: ElementRef<HTMLCanvasElement>;
    @ViewChild('ordersChart') ordersChartRef!: ElementRef<HTMLCanvasElement>;

    stats: StatCard[] = [
        {
            title: 'Total Users',
            value: '8,420',
            change: '+12%',
            isPositive: true,
            period: 'in the last month',
            iconType: 'users'
        },
        {
            title: 'Total Orders',
            value: '3,456',
            change: '-17%',
            isPositive: false,
            period: 'in the last month',
            iconType: 'orders'
        },
        {
            title: 'Total Revenue',
            value: '$124,854',
            change: '+14%',
            isPositive: true,
            period: 'in the last month',
            iconType: 'revenue'
        },
        {
            title: 'Total Customers',
            value: '42,456',
            change: '+11%',
            isPositive: true,
            period: 'in the last month',
            iconType: 'customers'
        }
    ];

    salesByChannel = [
        { name: 'Direct', value: 38.6, amount: '$300.56', color: '#6366f1' },
        { name: 'Affiliate', value: 22.5, amount: '$135.18', color: '#10b981' },
        { name: 'Sponsored', value: 30.8, amount: '$154.02', color: '#3b82f6' },
        { name: 'E-mail', value: 8.1, amount: '$48.96', color: '#f59e0b' }
    ];

    recentUsers = [
        { id: 1, name: 'Sarah Chen', email: 'sarah.chen@example.com', role: 'Customer', status: 'Active', joinDate: '2024-01-15', avatar: 'SC', color: '#6366f1' },
        { id: 2, name: 'Mike Ross', email: 'mike.ross@example.com', role: 'Customer', status: 'Active', joinDate: '2024-01-14', avatar: 'MR', color: '#10b981' },
        { id: 3, name: 'Emma Wilson', email: 'emma.wilson@example.com', role: 'Customer', status: 'Active', joinDate: '2024-01-13', avatar: 'EW', color: '#8b5cf6' },
        { id: 4, name: 'James Brown', email: 'james.brown@example.com', role: 'Customer', status: 'Inactive', joinDate: '2024-01-12', avatar: 'JB', color: '#f59e0b' },
        { id: 5, name: 'Lisa Anderson', email: 'lisa.anderson@example.com', role: 'Customer', status: 'Active', joinDate: '2024-01-11', avatar: 'LA', color: '#ec4899' }
    ];

    ngAfterViewInit() {
        setTimeout(() => {
            this.createRevenueChart();
            this.createSalesChart();
        }, 100);
    }

    createRevenueChart() {
        const ctx = this.revenueChartRef?.nativeElement?.getContext('2d');
        if (ctx) {
            new Chart(ctx, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                    datasets: [
                        {
                            label: 'Current Week',
                            data: [10, 8, 12, 10, 15, 20],
                            borderColor: '#10b981',
                            backgroundColor: (context) => {
                                const ctx = context.chart.ctx;
                                const gradient = ctx.createLinearGradient(0, 0, 0, 250);
                                gradient.addColorStop(0, 'rgba(16, 185, 129, 0.1)');
                                gradient.addColorStop(1, 'rgba(16, 185, 129, 0)');
                                return gradient;
                            },
                            borderWidth: 2.5,
                            tension: 0.4,
                            fill: true,
                            pointRadius: 0,
                            pointHoverRadius: 5,
                            pointHoverBackgroundColor: '#10b981',
                            pointHoverBorderColor: '#fff',
                            pointHoverBorderWidth: 2
                        },
                        {
                            label: 'Previous Week',
                            data: [8, 12, 10, 15, 12, 18],
                            borderColor: '#8b5cf6',
                            backgroundColor: (context) => {
                                const ctx = context.chart.ctx;
                                const gradient = ctx.createLinearGradient(0, 0, 0, 250);
                                gradient.addColorStop(0, 'rgba(139, 92, 246, 0.1)');
                                gradient.addColorStop(1, 'rgba(139, 92, 246, 0)');
                                return gradient;
                            },
                            borderWidth: 2.5,
                            tension: 0.4,
                            fill: true,
                            pointRadius: 0,
                            pointHoverRadius: 5,
                            pointHoverBackgroundColor: '#8b5cf6',
                            pointHoverBorderColor: '#fff',
                            pointHoverBorderWidth: 2
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        },
                        tooltip: {
                            backgroundColor: '#fff',
                            titleColor: '#111827',
                            bodyColor: '#6b7280',
                            borderColor: '#e5e7eb',
                            borderWidth: 1,
                            padding: 12,
                            displayColors: true,
                            boxWidth: 8,
                            boxHeight: 8,
                            usePointStyle: true,
                            boxPadding: 6
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            border: {
                                display: false
                            },
                            grid: {
                                color: '#f3f4f6',
                                drawTicks: false
                            },
                            ticks: {
                                padding: 10,
                                callback: (value) => value + 'M',
                                font: {
                                    size: 11,
                                    family: 'Inter'
                                },
                                color: '#9ca3af'
                            }
                        },
                        x: {
                            border: {
                                display: false
                            },
                            grid: {
                                display: false
                            },
                            ticks: {
                                padding: 10,
                                font: {
                                    size: 11,
                                    family: 'Inter'
                                },
                                color: '#9ca3af'
                            }
                        }
                    },
                    interaction: {
                        intersect: false,
                        mode: 'index'
                    }
                }
            });
        }
    }

    createSalesChart() {
        const ctx = this.ordersChartRef?.nativeElement?.getContext('2d');
        if (ctx) {
            new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: this.salesByChannel.map(s => s.name),
                    datasets: [{
                        data: this.salesByChannel.map(s => s.value),
                        backgroundColor: this.salesByChannel.map(s => s.color),
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    cutout: '75%',
                    plugins: {
                        legend: {
                            display: false
                        },
                        tooltip: {
                            backgroundColor: '#fff',
                            titleColor: '#111827',
                            bodyColor: '#6b7280',
                            borderColor: '#e5e7eb',
                            borderWidth: 1,
                            padding: 12,
                            displayColors: true,
                            boxWidth: 8,
                            boxHeight: 8,
                            callbacks: {
                                label: (context) => `${context.label}: ${context.parsed}%`
                            }
                        }
                    }
                }
            });
        }
    }

    getIconPath(iconType: string): string {
        const icons: Record<string, string> = {
            users: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
            orders: 'M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0',
            revenue: 'M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
            customers: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8z'
        };
        return icons[iconType] || icons['users'];
    }
}
