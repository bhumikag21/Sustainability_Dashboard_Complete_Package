// Application data and configuration
const appData = {
    "historical_metrics": [
        {"date": "2024-08-15", "energy_consumption": 8.2, "water_usage": 215, "waste_generation": 42, "co2_emissions": 2.6, "recycling_rate": 78, "is_anomaly": false},
        {"date": "2024-08-16", "energy_consumption": 8.5, "water_usage": 220, "waste_generation": 45, "co2_emissions": 2.8, "recycling_rate": 75, "is_anomaly": false},
        {"date": "2024-08-17", "energy_consumption": 12.8, "water_usage": 310, "waste_generation": 68, "co2_emissions": 4.2, "recycling_rate": 52, "is_anomaly": true},
        {"date": "2024-08-18", "energy_consumption": 8.3, "water_usage": 218, "waste_generation": 43, "co2_emissions": 2.7, "recycling_rate": 76, "is_anomaly": false},
        {"date": "2024-08-19", "energy_consumption": 8.7, "water_usage": 225, "waste_generation": 46, "co2_emissions": 2.9, "recycling_rate": 74, "is_anomaly": false},
        {"date": "2024-08-20", "energy_consumption": 8.4, "water_usage": 222, "waste_generation": 44, "co2_emissions": 2.8, "recycling_rate": 75, "is_anomaly": false}
    ],
    "facility_breakdown": [
        {"facility": "Spinning Unit", "energy_consumption": 6.2, "water_usage": 80, "waste_generation": 25, "efficiency_score": 85},
        {"facility": "Weaving Unit", "energy_consumption": 4.8, "water_usage": 60, "waste_generation": 20, "efficiency_score": 88},
        {"facility": "Dyeing Unit", "energy_consumption": 12.5, "water_usage": 350, "waste_generation": 70, "efficiency_score": 72},
        {"facility": "Finishing Unit", "energy_consumption": 8.3, "water_usage": 180, "waste_generation": 35, "efficiency_score": 79},
        {"facility": "Packaging Unit", "energy_consumption": 2.1, "water_usage": 15, "waste_generation": 10, "efficiency_score": 92}
    ],
    "sustainability_goals": [
        {"category": "Energy Efficiency", "target": "Reduce energy consumption by 15% by 2025", "current_progress": 68, "target_value": 7.2, "current_value": 8.5},
        {"category": "Water Conservation", "target": "Reduce water usage by 25% by 2025", "current_progress": 45, "target_value": 165, "current_value": 220},
        {"category": "Waste Reduction", "target": "Achieve 90% recycling rate", "current_progress": 83, "target_value": 90, "current_value": 75},
        {"category": "Carbon Footprint", "target": "Carbon neutrality by 2030", "current_progress": 52, "target_value": 0, "current_value": 2.8}
    ],
    "compliance_status": [
        {"standard": "ISO 14001", "status": "Compliant", "last_audit": "2024-03-15", "compliance_score": 94},
        {"standard": "OEKO-TEX Standard 100", "status": "Compliant", "last_audit": "2024-01-22", "compliance_score": 89},
        {"standard": "GOTS Certification", "status": "Under Review", "last_audit": "2024-06-10", "compliance_score": 78},
        {"standard": "ZDHC MRSL", "status": "Compliant", "last_audit": "2024-05-08", "compliance_score": 91},
        {"standard": "Cradle to Cradle", "status": "Non-Compliant", "last_audit": "2024-04-20", "compliance_score": 65}
    ],
    "current_metrics": {
        "energy_consumption": 8.5,
        "water_usage": 220,
        "waste_generation": 45,
        "co2_emissions": 2.8,
        "recycling_rate": 75.3,
        "production_volume": 52.1,
        "total_cost_impact": 1247.50,
        "last_updated": "2025-08-20 18:11:00"
    },
    "thresholds": {
        "energy_consumption_max": 10.0,
        "water_usage_max": 280,
        "waste_generation_max": 55,
        "co2_emissions_max": 3.5,
        "recycling_rate_min": 70
    }
};

// Chart instances
let trendsChart = null;
let facilityChart = null;

// Application initialization
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupEventListeners();
    initializeCharts();
    populateDashboard();
    startRealTimeUpdates();
}

// Event Listeners
function setupEventListeners() {
    // Mobile menu toggle
    const menuToggle = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');
    const mobileOverlay = document.getElementById('mobile-overlay');
    const sidebarClose = document.getElementById('sidebar-close');

    menuToggle?.addEventListener('click', () => {
        sidebar.classList.add('active');
        mobileOverlay.classList.add('active');
    });

    sidebarClose?.addEventListener('click', () => {
        sidebar.classList.remove('active');
        mobileOverlay.classList.remove('active');
    });

    mobileOverlay?.addEventListener('click', () => {
        sidebar.classList.remove('active');
        mobileOverlay.classList.remove('active');
    });

    // Navigation
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const section = item.getAttribute('data-section');
            switchSection(section);

            // Update active nav item
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            // Close mobile menu
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('active');
                mobileOverlay.classList.remove('active');
            }
        });
    });

    // Refresh button
    const refreshBtn = document.getElementById('refresh-btn');
    refreshBtn?.addEventListener('click', () => {
        refreshBtn.classList.add('loading');
        updateDashboardData();
        setTimeout(() => {
            refreshBtn.classList.remove('loading');
        }, 1000);
    });

    // Export buttons
    const generateReportBtn = document.getElementById('generate-report');
    const exportDataBtn = document.getElementById('export-data');

    generateReportBtn?.addEventListener('click', generateReport);
    exportDataBtn?.addEventListener('click', exportData);

    // Time range selector
    const timeRangeSelect = document.getElementById('timeRange');
    timeRangeSelect?.addEventListener('change', () => {
        updateTrendsChart();
    });
}

// Section switching
function switchSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');

        // Refresh charts when switching to relevant sections
        if (sectionId === 'trends') {
            setTimeout(() => updateTrendsChart(), 100);
        } else if (sectionId === 'facilities') {
            setTimeout(() => updateFacilityChart(), 100);
        }
    }
}

// Chart initialization
function initializeCharts() {
    initializeTrendsChart();
    initializeFacilityChart();
}

function initializeTrendsChart() {
    const ctx = document.getElementById('trendsChart');
    if (!ctx) return;

    const data = appData.historical_metrics;
    const labels = data.map(item => new Date(item.date).toLocaleDateString());

    trendsChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Energy Consumption (kWh/kg)',
                    data: data.map(item => item.energy_consumption),
                    borderColor: '#4299E1',
                    backgroundColor: 'rgba(66, 153, 225, 0.1)',
                    tension: 0.4,
                    yAxisID: 'y'
                },
                {
                    label: 'Water Usage (L/kg)',
                    data: data.map(item => item.water_usage),
                    borderColor: '#38B2AC',
                    backgroundColor: 'rgba(56, 178, 172, 0.1)',
                    tension: 0.4,
                    yAxisID: 'y1'
                },
                {
                    label: 'CO₂ Emissions (kg/kg)',
                    data: data.map(item => item.co2_emissions),
                    borderColor: '#ED8936',
                    backgroundColor: 'rgba(237, 137, 54, 0.1)',
                    tension: 0.4,
                    yAxisID: 'y'
                },
                {
                    label: 'Waste Generation (kg/ton)',
                    data: data.map(item => item.waste_generation),
                    borderColor: '#48BB78',
                    backgroundColor: 'rgba(72, 187, 120, 0.1)',
                    tension: 0.4,
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false,
            },
            scales: {
                x: {
                    display: true,
                    title: {
                        display: true,
                        text: 'Date'
                    }
                },
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    title: {
                        display: true,
                        text: 'Energy (kWh/kg) / CO₂ (kg/kg)'
                    },
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    title: {
                        display: true,
                        text: 'Water (L/kg) / Waste (kg/ton)'
                    },
                    grid: {
                        drawOnChartArea: false,
                    },
                }
            },
            plugins: {
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: 'white',
                    bodyColor: 'white'
                },
                legend: {
                    position: 'top'
                }
            },
            elements: {
                point: {
                    radius: function(context) {
                        const index = context.dataIndex;
                        const data = appData.historical_metrics[index];
                        return data?.is_anomaly ? 8 : 4;
                    },
                    backgroundColor: function(context) {
                        const index = context.dataIndex;
                        const data = appData.historical_metrics[index];
                        return data?.is_anomaly ? '#F56565' : context.dataset.borderColor;
                    }
                }
            }
        }
    });

    // Set chart height
    ctx.style.height = '400px';
}

function initializeFacilityChart() {
    const ctx = document.getElementById('facilityChart');
    if (!ctx) return;

    const data = appData.facility_breakdown;
    const labels = data.map(item => item.facility);

    facilityChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Energy Consumption (kWh/kg)',
                    data: data.map(item => item.energy_consumption),
                    backgroundColor: 'rgba(66, 153, 225, 0.7)',
                    borderColor: '#4299E1',
                    borderWidth: 1
                },
                {
                    label: 'Water Usage (L/kg)',
                    data: data.map(item => item.water_usage),
                    backgroundColor: 'rgba(56, 178, 172, 0.7)',
                    borderColor: '#38B2AC',
                    borderWidth: 1
                },
                {
                    label: 'Waste Generation (kg/ton)',
                    data: data.map(item => item.waste_generation),
                    backgroundColor: 'rgba(72, 187, 120, 0.7)',
                    borderColor: '#48BB78',
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Impact Level'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Facilities'
                    }
                }
            },
            plugins: {
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: 'white',
                    bodyColor: 'white'
                },
                legend: {
                    position: 'top'
                }
            }
        }
    });

    // Set chart height
    ctx.style.height = '400px';
}

// Dashboard population
function populateDashboard() {
    updateKPICards();
    updateAlerts();
    updateFacilityList();
    updateGoalsGrid();
    updateComplianceGrid();
    updateAnomalyList();
}

function updateKPICards() {
    const currentMetrics = appData.current_metrics;

    // Update values
    document.getElementById('energy-value').textContent = currentMetrics.energy_consumption;
    document.getElementById('water-value').textContent = currentMetrics.water_usage;
    document.getElementById('waste-value').textContent = currentMetrics.waste_generation;
    document.getElementById('emissions-value').textContent = currentMetrics.co2_emissions;

    // Update last updated time
    document.getElementById('last-updated').textContent = currentMetrics.last_updated;
}

function updateAlerts() {
    const alertPanel = document.getElementById('alert-panel');
    if (!alertPanel) return;

    const alerts = [];
    const currentMetrics = appData.current_metrics;
    const thresholds = appData.thresholds;

    // Check for threshold violations
    if (currentMetrics.energy_consumption > thresholds.energy_consumption_max) {
        alerts.push({
            type: 'critical',
            icon: 'fas fa-exclamation-triangle',
            title: 'High Energy Consumption',
            message: `Energy consumption (${currentMetrics.energy_consumption} kWh/kg) exceeds threshold (${thresholds.energy_consumption_max} kWh/kg)`
        });
    }

    if (currentMetrics.water_usage > thresholds.water_usage_max) {
        alerts.push({
            type: 'critical',
            icon: 'fas fa-exclamation-triangle',
            title: 'High Water Usage',
            message: `Water usage (${currentMetrics.water_usage} L/kg) exceeds threshold (${thresholds.water_usage_max} L/kg)`
        });
    }

    if (currentMetrics.recycling_rate < thresholds.recycling_rate_min) {
        alerts.push({
            type: 'warning',
            icon: 'fas fa-exclamation',
            title: 'Low Recycling Rate',
            message: `Recycling rate (${currentMetrics.recycling_rate}%) below minimum target (${thresholds.recycling_rate_min}%)`
        });
    }

    // Add info alert about recent improvements
    alerts.push({
        type: 'info',
        icon: 'fas fa-info-circle',
        title: 'System Update',
        message: 'Sustainability metrics updated successfully. All systems operational.'
    });

    // Generate HTML
    alertPanel.innerHTML = alerts.map(alert => `
        <div class="alert ${alert.type}">
            <div class="alert-icon">
                <i class="${alert.icon}"></i>
            </div>
            <div class="alert-content">
                <h4>${alert.title}</h4>
                <p>${alert.message}</p>
            </div>
        </div>
    `).join('');
}

function updateFacilityList() {
    const facilityList = document.getElementById('facility-list');
    if (!facilityList) return;

    const facilities = appData.facility_breakdown;

    facilityList.innerHTML = facilities.map(facility => `
        <div class="facility-item">
            <div class="facility-name">${facility.facility}</div>
            <div class="facility-metrics">
                <div>Energy: ${facility.energy_consumption} kWh/kg</div>
                <div>Efficiency: ${facility.efficiency_score}%</div>
                <div>Water: ${facility.water_usage} L/kg</div>
                <div>Waste: ${facility.waste_generation} kg/ton</div>
            </div>
        </div>
    `).join('');
}

function updateGoalsGrid() {
    const goalsGrid = document.getElementById('goals-grid');
    if (!goalsGrid) return;

    const goals = appData.sustainability_goals;

    goalsGrid.innerHTML = goals.map(goal => `
        <div class="goal-card">
            <div class="goal-header">
                <div class="goal-category">${goal.category}</div>
                <div class="goal-progress-text">${goal.current_progress}%</div>
            </div>
            <div class="goal-target">${goal.target}</div>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${goal.current_progress}%"></div>
            </div>
            <div class="goal-details">
                Current: ${goal.current_value} | Target: ${goal.target_value}
            </div>
        </div>
    `).join('');
}

function updateComplianceGrid() {
    const complianceGrid = document.getElementById('compliance-grid');
    if (!complianceGrid) return;

    const compliance = appData.compliance_status;

    complianceGrid.innerHTML = compliance.map(item => `
        <div class="compliance-card ${item.status.toLowerCase().replace(' ', '-')}">
            <div class="compliance-header">
                <div class="compliance-standard">${item.standard}</div>
            </div>
            <div class="compliance-status ${item.status.toLowerCase().replace(' ', '-')}">${item.status}</div>
            <div class="compliance-details">
                <div>Last Audit: ${new Date(item.last_audit).toLocaleDateString()}</div>
                <div>Score: ${item.compliance_score}%</div>
            </div>
        </div>
    `).join('');
}

function updateAnomalyList() {
    const anomalyList = document.getElementById('anomaly-list');
    if (!anomalyList) return;

    const anomalies = appData.historical_metrics.filter(item => item.is_anomaly);

    if (anomalies.length === 0) {
        anomalyList.innerHTML = '<div class="no-anomalies">No anomalies detected in the selected time period.</div>';
        return;
    }

    anomalyList.innerHTML = anomalies.map(anomaly => `
        <div class="anomaly-item">
            <div class="anomaly-date">${new Date(anomaly.date).toLocaleDateString()}</div>
            <div class="anomaly-details">
                <div>Energy: ${anomaly.energy_consumption} kWh/kg</div>
                <div>Water: ${anomaly.water_usage} L/kg</div>
                <div>CO₂: ${anomaly.co2_emissions} kg/kg</div>
            </div>
        </div>
    `).join('');
}

// Chart updates
function updateTrendsChart() {
    if (!trendsChart) return;

    // This would typically fetch new data based on the selected time range
    // For now, we'll just refresh the existing chart
    trendsChart.update();
}

function updateFacilityChart() {
    if (!facilityChart) return;

    facilityChart.update();
}

// Real-time updates
function startRealTimeUpdates() {
    // Simulate real-time updates every 30 seconds
    setInterval(() => {
        updateDashboardData();
    }, 30000);
}

function updateDashboardData() {
    // Simulate small changes in metrics
    const currentMetrics = appData.current_metrics;

    // Add small random variations
    currentMetrics.energy_consumption += (Math.random() - 0.5) * 0.2;
    currentMetrics.water_usage += (Math.random() - 0.5) * 5;
    currentMetrics.waste_generation += (Math.random() - 0.5) * 2;
    currentMetrics.co2_emissions += (Math.random() - 0.5) * 0.1;
    currentMetrics.recycling_rate += (Math.random() - 0.5) * 1;

    // Keep values within reasonable bounds
    currentMetrics.energy_consumption = Math.max(5, Math.min(15, currentMetrics.energy_consumption));
    currentMetrics.water_usage = Math.max(150, Math.min(400, currentMetrics.water_usage));
    currentMetrics.waste_generation = Math.max(20, Math.min(80, currentMetrics.waste_generation));
    currentMetrics.co2_emissions = Math.max(1.5, Math.min(5, currentMetrics.co2_emissions));
    currentMetrics.recycling_rate = Math.max(50, Math.min(95, currentMetrics.recycling_rate));

    // Round values
    currentMetrics.energy_consumption = Math.round(currentMetrics.energy_consumption * 10) / 10;
    currentMetrics.water_usage = Math.round(currentMetrics.water_usage);
    currentMetrics.waste_generation = Math.round(currentMetrics.waste_generation);
    currentMetrics.co2_emissions = Math.round(currentMetrics.co2_emissions * 10) / 10;
    currentMetrics.recycling_rate = Math.round(currentMetrics.recycling_rate * 10) / 10;

    // Update timestamp
    currentMetrics.last_updated = new Date().toLocaleString();

    // Update UI
    updateKPICards();
    updateAlerts();
}

// Export functionality
function generateReport() {
    // Simulate report generation
    alert('PDF Report generation started. You will receive an email when the report is ready.');
}

function exportData() {
    // Create CSV data
    const csvData = convertToCSV(appData.historical_metrics);
    downloadCSV(csvData, 'sustainability_data.csv');
}

function convertToCSV(data) {
    const headers = Object.keys(data[0]);
    const csvContent = [
        headers.join(','),
        ...data.map(row => headers.map(header => row[header]).join(','))
    ].join('\n');

    return csvContent;
}

function downloadCSV(csvContent, fileName) {
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');

    if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', fileName);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}

// Utility functions
function formatNumber(num, decimals = 1) {
    return Number(num).toFixed(decimals);
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString();
}

function calculateChange(current, previous) {
    if (previous === 0) return 0;
    return ((current - previous) / previous * 100).toFixed(1);
}

// Error handling
window.addEventListener('error', function(e) {
    console.error('Dashboard error:', e.error);
    // Could show user-friendly error message
});

// Responsive helper
function checkScreenSize() {
    const sidebar = document.getElementById('sidebar');
    const mobileOverlay = document.getElementById('mobile-overlay');

    if (window.innerWidth > 768) {
        sidebar?.classList.remove('active');
        mobileOverlay?.classList.remove('active');
    }
}

window.addEventListener('resize', checkScreenSize);