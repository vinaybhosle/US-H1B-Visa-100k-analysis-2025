// Enhanced Dashboard data with professional terminology
const dashboardData = {
  enhanced_companies: [
    {"Company": "Amazon.com Services", "H1B_Count_2025": 10044, "Fee_Impact_USD": 1004400000, "Avg_Employee_Salary": 145000, "Revenue_Impact_Percentage": 0.8, "Sector": "Technology", "HQ_Country": "USA"},
    {"Company": "Tata Consultancy Services", "H1B_Count_2025": 5505, "Fee_Impact_USD": 550500000, "Avg_Employee_Salary": 75000, "Revenue_Impact_Percentage": 3.2, "Sector": "IT Services", "HQ_Country": "India"},
    {"Company": "Microsoft Corporation", "H1B_Count_2025": 5189, "Fee_Impact_USD": 518900000, "Avg_Employee_Salary": 155000, "Revenue_Impact_Percentage": 0.5, "Sector": "Technology", "HQ_Country": "USA"},
    {"Company": "Meta Platforms", "H1B_Count_2025": 5123, "Fee_Impact_USD": 512300000, "Avg_Employee_Salary": 180000, "Revenue_Impact_Percentage": 1.1, "Sector": "Technology", "HQ_Country": "USA"},
    {"Company": "Apple Inc", "H1B_Count_2025": 4202, "Fee_Impact_USD": 420200000, "Avg_Employee_Salary": 165000, "Revenue_Impact_Percentage": 0.3, "Sector": "Technology", "HQ_Country": "USA"},
    {"Company": "Google LLC", "H1B_Count_2025": 4181, "Fee_Impact_USD": 418100000, "Avg_Employee_Salary": 170000, "Revenue_Impact_Percentage": 0.4, "Sector": "Technology", "HQ_Country": "USA"},
    {"Company": "Deloitte", "H1B_Count_2025": 2353, "Fee_Impact_USD": 235300000, "Avg_Employee_Salary": 120000, "Revenue_Impact_Percentage": 1.8, "Sector": "Consulting", "HQ_Country": "USA"},
    {"Company": "Infosys Limited", "H1B_Count_2025": 2004, "Fee_Impact_USD": 200400000, "Avg_Employee_Salary": 70000, "Revenue_Impact_Percentage": 2.8, "Sector": "IT Services", "HQ_Country": "India"},
    {"Company": "Wipro Limited", "H1B_Count_2025": 1523, "Fee_Impact_USD": 152300000, "Avg_Employee_Salary": 68000, "Revenue_Impact_Percentage": 4.1, "Sector": "IT Services", "HQ_Country": "India"},
    {"Company": "Tech Mahindra Americas", "H1B_Count_2025": 951, "Fee_Impact_USD": 95100000, "Avg_Employee_Salary": 72000, "Revenue_Impact_Percentage": 5.2, "Sector": "IT Services", "HQ_Country": "India"}
  ],
  enhanced_sectors: [
    {"Sector": "Technology", "H1B_Workers": 195000, "Percentage": 65.0, "Avg_Salary_USD": 125000, "Total_Fee_Impact_USD": 19500000000, "Impact_Level": "High Priority"},
    {"Sector": "IT Services", "H1B_Workers": 60000, "Percentage": 20.0, "Avg_Salary_USD": 85000, "Total_Fee_Impact_USD": 6000000000, "Impact_Level": "Significant"},
    {"Sector": "Consulting", "H1B_Workers": 16500, "Percentage": 5.5, "Avg_Salary_USD": 110000, "Total_Fee_Impact_USD": 1650000000, "Impact_Level": "Significant"},
    {"Sector": "Healthcare", "H1B_Workers": 9000, "Percentage": 3.0, "Avg_Salary_USD": 95000, "Total_Fee_Impact_USD": 900000000, "Impact_Level": "Moderate"},
    {"Sector": "Engineering", "H1B_Workers": 7500, "Percentage": 2.5, "Avg_Salary_USD": 90000, "Total_Fee_Impact_USD": 750000000, "Impact_Level": "Moderate"},
    {"Sector": "Finance", "H1B_Workers": 6000, "Percentage": 2.0, "Avg_Salary_USD": 115000, "Total_Fee_Impact_USD": 600000000, "Impact_Level": "Moderate"},
    {"Sector": "Education", "H1B_Workers": 4500, "Percentage": 1.5, "Avg_Salary_USD": 70000, "Total_Fee_Impact_USD": 450000000, "Impact_Level": "Low"},
    {"Sector": "Manufacturing", "H1B_Workers": 2500, "Percentage": 0.8, "Avg_Salary_USD": 85000, "Total_Fee_Impact_USD": 250000000, "Impact_Level": "Low"}
  ],
  enhanced_applications: [
    {"Application_Type": "New H1B Applications", "Count_2025": 85000, "Old_Fee_USD": 4500, "New_Fee_USD": 100000, "Total_Impact_USD": 8500000000, "Impact_Category": "High Priority"},
    {"Application_Type": "H1B Renewals", "Count_2025": 120000, "Old_Fee_USD": 4500, "New_Fee_USD": 100000, "Total_Impact_USD": 12000000000, "Impact_Category": "High Priority"},
    {"Application_Type": "H1B Transfers", "Count_2025": 45000, "Old_Fee_USD": 4500, "New_Fee_USD": 100000, "Total_Impact_USD": 4500000000, "Impact_Category": "Significant"},
    {"Application_Type": "H1B Extensions", "Count_2025": 80000, "Old_Fee_USD": 4500, "New_Fee_USD": 100000, "Total_Impact_USD": 8000000000, "Impact_Category": "High Priority"},
    {"Application_Type": "H4 Dependent Visas", "Count_2025": 35000, "Old_Fee_USD": 0, "New_Fee_USD": 0, "Total_Impact_USD": 0, "Impact_Category": "No Impact"},
    {"Application_Type": "Status Changes", "Count_2025": 15000, "Old_Fee_USD": 4500, "New_Fee_USD": 100000, "Total_Impact_USD": 1500000000, "Impact_Category": "Moderate"}
  ],
  deadline_impact: [
    {"Risk_Category": "Currently in United States", "Count": 450000, "Financial_Risk_USD": 0, "Action_Required": "Maintain Status", "Risk_Level": "Low", "Timeline": "Ongoing"},
    {"Risk_Category": "Outside United States", "Count": 50000, "Financial_Risk_USD": 5000000000, "Action_Required": "Entry Restrictions Apply", "Risk_Level": "High Priority", "Timeline": "Immediate"},
    {"Risk_Category": "Return Before Deadline", "Count": 20000, "Financial_Risk_USD": 2000000000, "Action_Required": "Entry by September 21", "Risk_Level": "Immediate Action Required", "Timeline": "24 Hours"},
    {"Risk_Category": "New Applications", "Count": 85000, "Financial_Risk_USD": 8500000000, "Action_Required": "Fee Payment Required", "Risk_Level": "High Priority", "Timeline": "2026 Cycle"},
    {"Risk_Category": "Renewal Applications", "Count": 120000, "Financial_Risk_USD": 12000000000, "Action_Required": "Fee Payment Required", "Risk_Level": "High Priority", "Timeline": "2026 Cycle"},
    {"Risk_Category": "Corporate Transfers", "Count": 25000, "Financial_Risk_USD": 2500000000, "Action_Required": "Policy Compliance", "Risk_Level": "Moderate", "Timeline": "Q4 2025"}
  ],
  indian_vs_others: [
    {"Category": "Indian Nationals", "Count": 205000, "Percentage": 71.9, "Financial_Impact_USD": 20500000000},
    {"Category": "Other Nationalities", "Count": 80000, "Percentage": 28.1, "Financial_Impact_USD": 8000000000}
  ],
  international_comparison: [
    {"Country": "United States", "Fee_USD": 100000, "Processing_Time": "6-12 months", "Status": "Highest Globally"},
    {"Country": "Canada", "Fee_USD": 1540, "Processing_Time": "2-4 months", "Status": "Competitive"},
    {"Country": "Australia", "Fee_USD": 2770, "Processing_Time": "3-6 months", "Status": "Competitive"},
    {"Country": "United Kingdom", "Fee_USD": 1220, "Processing_Time": "3-8 weeks", "Status": "Competitive"},
    {"Country": "Germany", "Fee_USD": 920, "Processing_Time": "2-3 months", "Status": "Competitive"},
    {"Country": "Netherlands", "Fee_USD": 680, "Processing_Time": "2-4 weeks", "Status": "Competitive"}
  ]
};

// Professional color scheme - navy blue, dark gray, light gray
const professionalColors = {
  primary: '#1e3a8a',    // Navy blue
  secondary: '#374151',   // Dark gray  
  tertiary: '#6b7280',   // Light gray
  accent1: '#f59e0b',    // Amber for warnings
  accent2: '#10b981',    // Green for success
  accent3: '#ef4444',    // Red for high priority
  background: '#ffffff',  // White background
  surface: '#f8fafc'     // Light surface
};

const chartColorPalette = [
  professionalColors.primary,
  professionalColors.secondary,
  professionalColors.tertiary,
  professionalColors.accent1,
  professionalColors.accent2,
  professionalColors.accent3,
  '#0f172a', '#64748b', '#94a3b8', '#cbd5e1'
];

// Global chart storage
window.chartInstances = {};

// Tab functionality - Fixed version
function initializeTabs() {
  const tabs = document.querySelectorAll('.nav-tab');
  const tabContents = document.querySelectorAll('.tab-content');

  console.log('Initializing tabs:', tabs.length, 'contents:', tabContents.length);

  tabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      e.preventDefault();
      const targetTab = tab.getAttribute('data-tab');
      
      console.log('Tab clicked:', targetTab);
      
      // Remove active class from all tabs and contents
      tabs.forEach(t => t.classList.remove('active'));
      tabContents.forEach(content => content.classList.remove('active'));
      
      // Add active class to clicked tab
      tab.classList.add('active');
      
      // Find and activate corresponding content
      const targetContent = document.getElementById(targetTab);
      if (targetContent) {
        targetContent.classList.add('active');
        console.log('Activated content for:', targetTab);
        
        // Initialize charts when switching to specific tabs with delay
        setTimeout(() => {
          switch(targetTab) {
            case 'indian-vs-others':
              console.log('Creating Indian vs Others chart');
              createIndianVsOthersChart();
              break;
            case 'companies':
              console.log('Creating Companies chart');
              createCompaniesChart();
              break;
            case 'sectors':
              console.log('Creating Sector charts');
              createSectorChart();
              createSectorFinancialChart();
              break;
            case 'applications':
              console.log('Creating Application charts');
              createApplicationsChart();
              createApplicationsFinancialChart();
              break;
            case 'deadline':
              console.log('Creating Deadline charts');
              createDeadlineChart();
              createRiskFinancialChart();
              break;
            case 'international':
              console.log('Creating International chart');
              createInternationalChart();
              break;
            default:
              console.log('No specific chart initialization for:', targetTab);
          }
        }, 100);
      } else {
        console.error('Target content not found:', targetTab);
      }
    });
  });
}

// Chart creation functions
function createIndianVsOthersChart() {
  const ctx = document.getElementById('indianVsOthersChart');
  if (!ctx) {
    console.log('indianVsOthersChart element not found');
    return;
  }

  if (window.chartInstances.indianChart) {
    window.chartInstances.indianChart.destroy();
  }

  const data = dashboardData.indian_vs_others;
  
  window.chartInstances.indianChart = new Chart(ctx, {
    type: 'pie',
    data: {
      labels: data.map(item => item.Category),
      datasets: [{
        data: data.map(item => item.Count),
        backgroundColor: [professionalColors.primary, professionalColors.secondary],
        borderWidth: 3,
        borderColor: professionalColors.background
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: {
          display: true,
          text: 'H1B Impact Distribution by Nationality',
          font: {
            size: 16,
            weight: 'bold'
          },
          color: professionalColors.primary,
          padding: 20
        },
        legend: {
          position: 'bottom',
          labels: {
            padding: 20,
            font: {
              size: 12
            },
            color: professionalColors.secondary
          }
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              const item = data[context.dataIndex];
              return [
                `${context.label}`,
                `Count: ${item.Count.toLocaleString()}`,
                `Percentage: ${item.Percentage}%`,
                `Financial Impact: $${(item.Financial_Impact_USD / 1000000000).toFixed(1)}B`
              ];
            }
          }
        }
      }
    }
  });
}

function createCompaniesChart() {
  const ctx = document.getElementById('companiesChart');
  if (!ctx) {
    console.log('companiesChart element not found');
    return;
  }

  if (window.chartInstances.companiesChart) {
    window.chartInstances.companiesChart.destroy();
  }

  const companies = dashboardData.enhanced_companies.slice(0, 8);
  
  window.chartInstances.companiesChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: companies.map(c => c.Company.replace(' Inc', '').replace(' LLC', '').replace(' Corporation', '')),
      datasets: [{
        label: 'H1B Applications',
        data: companies.map(c => c.H1B_Count_2025),
        backgroundColor: professionalColors.primary,
        borderColor: professionalColors.primary,
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: 'y',
      plugins: {
        title: {
          display: true,
          text: 'Top Companies by H1B Application Volume',
          font: {
            size: 16,
            weight: 'bold'
          },
          color: professionalColors.primary
        },
        legend: {
          display: false
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              const company = companies[context.dataIndex];
              return [
                `H1B Applications: ${context.parsed.x.toLocaleString()}`,
                `Financial Impact: $${(company.Fee_Impact_USD / 1000000).toFixed(0)}M`,
                `Avg Salary: $${company.Avg_Employee_Salary.toLocaleString()}`
              ];
            }
          }
        }
      },
      scales: {
        x: {
          beginAtZero: true,
          ticks: {
            callback: function(value) {
              return value.toLocaleString();
            }
          },
          grid: {
            color: '#e5e7eb'
          }
        },
        y: {
          ticks: {
            font: {
              size: 11
            }
          },
          grid: {
            display: false
          }
        }
      }
    }
  });
}

// Populate companies table
function populateCompaniesTable() {
  const tableBody = document.getElementById('companies-table-body');
  if (!tableBody) return;
  
  tableBody.innerHTML = '';
  
  dashboardData.enhanced_companies.forEach(company => {
    const row = document.createElement('tr');
    
    const impactLevel = getImpactLevel(company.Fee_Impact_USD);
    const statusClass = getStatusClass(impactLevel);
    
    row.innerHTML = `
      <td><strong>${company.Company}</strong></td>
      <td>${company.H1B_Count_2025.toLocaleString()}</td>
      <td>$${(company.Fee_Impact_USD / 1000000).toFixed(1)}M</td>
      <td>${company.Sector}</td>
      <td><span class="status ${statusClass}">${impactLevel}</span></td>
    `;
    
    tableBody.appendChild(row);
  });
}

// Helper functions with professional terminology
function getImpactLevel(impact) {
  if (impact > 500000000) return 'High Priority';
  if (impact > 200000000) return 'Significant';
  if (impact > 100000000) return 'Moderate';
  return 'Low';
}

function getStatusClass(level) {
  switch(level) {
    case 'High Priority': return 'status--error';
    case 'Significant': return 'status--warning';
    case 'Moderate': return 'status--info';
    default: return 'status--success';
  }
}

// Sector charts
function createSectorChart() {
  const ctx = document.getElementById('sectorChart');
  if (!ctx) {
    console.log('sectorChart element not found');
    return;
  }

  if (window.chartInstances.sectorChart) {
    window.chartInstances.sectorChart.destroy();
  }

  const sectorData = dashboardData.enhanced_sectors;
  
  window.chartInstances.sectorChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: sectorData.map(item => item.Sector),
      datasets: [{
        data: sectorData.map(item => item.Percentage),
        backgroundColor: chartColorPalette,
        borderWidth: 2,
        borderColor: professionalColors.background
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: {
          display: true,
          text: 'H1B Distribution by Industry Sector',
          font: {
            size: 16,
            weight: 'bold'
          },
          color: professionalColors.primary
        },
        legend: {
          position: 'right',
          labels: {
            color: professionalColors.secondary,
            font: {
              size: 11
            }
          }
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              const sector = sectorData[context.dataIndex];
              return [
                `${context.label}: ${context.parsed}%`,
                `Workers: ${sector.H1B_Workers.toLocaleString()}`,
                `Avg Salary: $${sector.Avg_Salary_USD.toLocaleString()}`
              ];
            }
          }
        }
      }
    }
  });
}

function createSectorFinancialChart() {
  const ctx = document.getElementById('sectorFinancialChart');
  if (!ctx) {
    console.log('sectorFinancialChart element not found');
    return;
  }

  if (window.chartInstances.sectorFinancialChart) {
    window.chartInstances.sectorFinancialChart.destroy();
  }

  const sectorData = dashboardData.enhanced_sectors.slice(0, 6);
  
  window.chartInstances.sectorFinancialChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: sectorData.map(item => item.Sector),
      datasets: [{
        label: 'Financial Impact ($B)',
        data: sectorData.map(item => item.Total_Fee_Impact_USD / 1000000000),
        backgroundColor: professionalColors.secondary,
        borderColor: professionalColors.secondary,
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: {
          display: true,
          text: 'Financial Impact by Sector (Billions USD)',
          font: {
            size: 16,
            weight: 'bold'
          },
          color: professionalColors.primary
        },
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: function(value) {
              return '$' + value.toFixed(1) + 'B';
            }
          },
          grid: {
            color: '#e5e7eb'
          }
        },
        x: {
          ticks: {
            maxRotation: 45,
            minRotation: 45,
            font: {
              size: 10
            }
          },
          grid: {
            display: false
          }
        }
      }
    }
  });
}

// Application charts
function createApplicationsChart() {
  const ctx = document.getElementById('applicationsChart');
  if (!ctx) {
    console.log('applicationsChart element not found');
    return;
  }

  if (window.chartInstances.applicationsChart) {
    window.chartInstances.applicationsChart.destroy();
  }

  const applicationData = dashboardData.enhanced_applications.filter(app => app.Total_Impact_USD > 0);
  
  window.chartInstances.applicationsChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: applicationData.map(item => item.Application_Type.replace('H1B ', '')),
      datasets: [{
        label: 'Application Count',
        data: applicationData.map(item => item.Count_2025),
        backgroundColor: professionalColors.tertiary,
        borderColor: professionalColors.tertiary,
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: {
          display: true,
          text: 'Application Volume by Type (2025 Estimates)',
          font: {
            size: 16,
            weight: 'bold'
          },
          color: professionalColors.primary
        },
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: function(value) {
              return value.toLocaleString();
            }
          },
          grid: {
            color: '#e5e7eb'
          }
        },
        x: {
          ticks: {
            maxRotation: 45,
            minRotation: 45,
            font: {
              size: 10
            }
          },
          grid: {
            display: false
          }
        }
      }
    }
  });
}

function createApplicationsFinancialChart() {
  const ctx = document.getElementById('applicationsFinancialChart');
  if (!ctx) {
    console.log('applicationsFinancialChart element not found');
    return;
  }

  if (window.chartInstances.applicationsFinancialChart) {
    window.chartInstances.applicationsFinancialChart.destroy();
  }

  const applicationData = dashboardData.enhanced_applications.filter(app => app.Total_Impact_USD > 0);
  
  window.chartInstances.applicationsFinancialChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: applicationData.map(item => item.Application_Type.replace('H1B ', '')),
      datasets: [{
        label: 'Financial Impact ($B)',
        data: applicationData.map(item => item.Total_Impact_USD / 1000000000),
        backgroundColor: professionalColors.accent3,
        borderColor: professionalColors.accent3,
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: {
          display: true,
          text: 'Financial Impact by Application Type (Billions USD)',
          font: {
            size: 16,
            weight: 'bold'
          },
          color: professionalColors.primary
        },
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: function(value) {
              return '$' + value.toFixed(1) + 'B';
            }
          },
          grid: {
            color: '#e5e7eb'
          }
        },
        x: {
          ticks: {
            maxRotation: 45,
            minRotation: 45,
            font: {
              size: 10
            }
          },
          grid: {
            display: false
          }
        }
      }
    }
  });
}

// Deadline impact charts
function createDeadlineChart() {
  const ctx = document.getElementById('deadlineChart');
  if (!ctx) {
    console.log('deadlineChart element not found');
    return;
  }

  if (window.chartInstances.deadlineChart) {
    window.chartInstances.deadlineChart.destroy();
  }

  const deadlineData = dashboardData.deadline_impact.slice(0, 6);
  const colors = deadlineData.map(item => {
    switch(item.Risk_Level) {
      case 'Low': return professionalColors.accent2;
      case 'High Priority': return professionalColors.accent3;
      case 'Immediate Action Required': return '#dc2626';
      case 'Moderate': return professionalColors.accent1;
      default: return professionalColors.tertiary;
    }
  });
  
  window.chartInstances.deadlineChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: deadlineData.map(item => item.Risk_Category.replace('United States', 'US').replace('Applications', 'Apps')),
      datasets: [{
        label: 'Number of People',
        data: deadlineData.map(item => item.Count),
        backgroundColor: colors,
        borderColor: colors,
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: {
          display: true,
          text: 'September 21 Policy Impact by Risk Category',
          font: {
            size: 16,
            weight: 'bold'
          },
          color: professionalColors.primary
        },
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: function(value) {
              return value.toLocaleString();
            }
          },
          grid: {
            color: '#e5e7eb'
          }
        },
        x: {
          ticks: {
            maxRotation: 45,
            minRotation: 45,
            font: {
              size: 10
            }
          },
          grid: {
            display: false
          }
        }
      }
    }
  });
}

function createRiskFinancialChart() {
  const ctx = document.getElementById('riskFinancialChart');
  if (!ctx) {
    console.log('riskFinancialChart element not found');
    return;
  }

  if (window.chartInstances.riskFinancialChart) {
    window.chartInstances.riskFinancialChart.destroy();
  }

  const riskData = dashboardData.deadline_impact.filter(item => item.Financial_Risk_USD > 0);
  
  window.chartInstances.riskFinancialChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: riskData.map(item => item.Risk_Category.replace('Applications', 'Apps')),
      datasets: [{
        label: 'Financial Risk ($B)',
        data: riskData.map(item => item.Financial_Risk_USD / 1000000000),
        backgroundColor: professionalColors.accent3,
        borderColor: professionalColors.accent3,
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: {
          display: true,
          text: 'Financial Risk Assessment by Category (Billions USD)',
          font: {
            size: 16,
            weight: 'bold'
          },
          color: professionalColors.primary
        },
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: function(value) {
              return '$' + value.toFixed(1) + 'B';
            }
          },
          grid: {
            color: '#e5e7eb'
          }
        },
        x: {
          ticks: {
            maxRotation: 45,
            minRotation: 45,
            font: {
              size: 10
            }
          },
          grid: {
            display: false
          }
        }
      }
    }
  });
}

// International comparison chart
function createInternationalChart() {
  const ctx = document.getElementById('internationalChart');
  if (!ctx) {
    console.log('internationalChart element not found');
    return;
  }

  if (window.chartInstances.internationalChart) {
    window.chartInstances.internationalChart.destroy();
  }

  const intlData = dashboardData.international_comparison;
  
  window.chartInstances.internationalChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: intlData.map(item => item.Country),
      datasets: [{
        label: 'Visa Fee (USD)',
        data: intlData.map(item => item.Fee_USD),
        backgroundColor: intlData.map(item => 
          item.Country === 'United States' ? professionalColors.accent3 : professionalColors.primary
        ),
        borderColor: intlData.map(item => 
          item.Country === 'United States' ? professionalColors.accent3 : professionalColors.primary
        ),
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: {
          display: true,
          text: 'International Skilled Worker Visa Fee Comparison',
          font: {
            size: 16,
            weight: 'bold'
          },
          color: professionalColors.primary
        },
        legend: {
          display: false
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              const country = intlData[context.dataIndex];
              return [
                `Fee: $${context.parsed.y.toLocaleString()}`,
                `Processing Time: ${country.Processing_Time}`,
                `Status: ${country.Status}`
              ];
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          type: 'logarithmic',
          ticks: {
            callback: function(value) {
              return '$' + value.toLocaleString();
            }
          },
          grid: {
            color: '#e5e7eb'
          }
        },
        x: {
          ticks: {
            maxRotation: 45,
            minRotation: 45,
            font: {
              size: 10
            }
          },
          grid: {
            display: false
          }
        }
      }
    }
  });
}

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
  console.log('Dashboard initializing...');
  
  // Initialize tabs
  initializeTabs();
  
  // Populate companies table
  populateCompaniesTable();
  
  console.log('Dashboard initialization complete');
});