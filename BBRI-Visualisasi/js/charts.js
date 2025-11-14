// Chart instances
let priceChart, volumeChart, scatterChart, ohlcChart;

// Create all charts
function createAllCharts(data) {
    createPriceChart(data);
    createVolumeChart(data);
    createScatterChart(data);
    createOHLCChart(data);
}

// Chart 1: Line Chart - Price Trends
function createPriceChart(data) {
    const ctx = document.getElementById('priceChart').getContext('2d');
    
    if (priceChart) {
        priceChart.destroy();
    }
    
    const labels = data.map(d => formatDate(d.date));
    
    priceChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Open',
                    data: data.map(d => d.open),
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    tension: 0.4,
                    borderWidth: 2,
                    hidden: false
                },
                {
                    label: 'High',
                    data: data.map(d => d.high),
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    tension: 0.4,
                    borderWidth: 2,
                    hidden: false
                },
                {
                    label: 'Low',
                    data: data.map(d => d.low),
                    borderColor: '#ef4444',
                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                    tension: 0.4,
                    borderWidth: 2,
                    hidden: false
                },
                {
                    label: 'Close',
                    data: data.map(d => d.close),
                    borderColor: '#1e40af',
                    backgroundColor: 'rgba(30, 64, 175, 0.15)',
                    tension: 0.4,
                    borderWidth: 3,
                    hidden: false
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
            plugins: {
                title: {
                    display: false
                },
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        color: '#1e40af',
                        font: {
                            size: 12,
                            weight: 'bold'
                        },
                        padding: 15
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(30, 64, 175, 0.95)',
                    titleColor: '#ffffff',
                    bodyColor: '#ffffff',
                    borderColor: '#60a5fa',
                    borderWidth: 2,
                    padding: 12,
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + formatCurrency(context.parsed.y);
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    grid: {
                        color: 'rgba(30, 64, 175, 0.1)'
                    },
                    ticks: {
                        color: '#1e40af',
                        font: {
                            weight: 'bold'
                        },
                        callback: function(value) {
                            return formatCurrency(value);
                        }
                    }
                },
                x: {
                    grid: {
                        color: 'rgba(30, 64, 175, 0.05)'
                    },
                    ticks: {
                        color: '#1e40af',
                        maxRotation: 45,
                        minRotation: 45,
                        font: {
                            weight: 'bold'
                        }
                    }
                }
            }
        }
    });
}

// Chart 2: Bar Chart - Volume
function createVolumeChart(data) {
    const ctx = document.getElementById('volumeChart').getContext('2d');
    
    if (volumeChart) {
        volumeChart.destroy();
    }
    
    const labels = data.map(d => formatDate(d.date));
    const colors = data.map(d => d.close >= d.open ? '#10b981' : '#ef4444');
    
    volumeChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Volume Perdagangan',
                data: data.map(d => d.volume),
                backgroundColor: colors,
                borderColor: colors,
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        color: '#1e40af',
                        font: {
                            size: 12,
                            weight: 'bold'
                        },
                        padding: 15
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(30, 64, 175, 0.95)',
                    titleColor: '#ffffff',
                    bodyColor: '#ffffff',
                    borderColor: '#60a5fa',
                    borderWidth: 2,
                    padding: 12,
                    callbacks: {
                        label: function(context) {
                            return 'Volume: ' + formatNumber(context.parsed.y);
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(30, 64, 175, 0.1)'
                    },
                    ticks: {
                        color: '#1e40af',
                        font: {
                            weight: 'bold'
                        },
                        callback: function(value) {
                            return formatNumber(value);
                        }
                    }
                },
                x: {
                    grid: {
                        color: 'rgba(30, 64, 175, 0.05)'
                    },
                    ticks: {
                        color: '#1e40af',
                        maxRotation: 45,
                        minRotation: 45,
                        font: {
                            weight: 'bold'
                        }
                    }
                }
            }
        }
    });
}

// Chart 3: Scatter Plot - Price vs Volume
function createScatterChart(data) {
    const ctx = document.getElementById('scatterChart').getContext('2d');
    
    if (scatterChart) {
        scatterChart.destroy();
    }
    
    const scatterData = data.map(d => ({
        x: d.volume,
        y: d.close,
        r: (d.high - d.low) * 2.5 // Size represents volatility
    }));
    
    scatterChart = new Chart(ctx, {
        type: 'bubble',
        data: {
            datasets: [{
                label: 'Harga Penutupan vs Volume',
                data: scatterData,
                backgroundColor: 'rgba(37, 99, 235, 0.6)',
                borderColor: '#1e40af',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        color: '#1e40af',
                        font: {
                            size: 12,
                            weight: 'bold'
                        },
                        padding: 15
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(30, 64, 175, 0.95)',
                    titleColor: '#ffffff',
                    bodyColor: '#ffffff',
                    borderColor: '#60a5fa',
                    borderWidth: 2,
                    padding: 12,
                    callbacks: {
                        label: function(context) {
                            const volume = formatNumber(context.parsed.x);
                            const price = formatCurrency(context.parsed.y);
                            return [`Volume: ${volume}`, `Harga: ${price}`];
                        }
                    }
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Volume Perdagangan',
                        color: '#1e40af',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    grid: {
                        color: 'rgba(30, 64, 175, 0.1)'
                    },
                    ticks: {
                        color: '#1e40af',
                        font: {
                            weight: 'bold'
                        },
                        callback: function(value) {
                            return formatNumber(value);
                        }
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Harga Penutupan (Close)',
                        color: '#1e40af',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    grid: {
                        color: 'rgba(30, 64, 175, 0.1)'
                    },
                    ticks: {
                        color: '#1e40af',
                        font: {
                            weight: 'bold'
                        },
                        callback: function(value) {
                            return formatCurrency(value);
                        }
                    }
                }
            }
        }
    });
}

// Chart 4: OHLC Chart (simulated with bar chart)
function createOHLCChart(data) {
    const ctx = document.getElementById('ohlcChart').getContext('2d');
    
    if (ohlcChart) {
        ohlcChart.destroy();
    }
    
    const labels = data.map(d => formatDate(d.date));
    const colors = data.map(d => d.close >= d.open ? '#10b981' : '#ef4444');
    
    ohlcChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'High',
                    data: data.map(d => d.high),
                    backgroundColor: colors.map(c => c + '50'),
                    borderColor: colors,
                    borderWidth: 2
                },
                {
                    label: 'Low',
                    data: data.map(d => d.low),
                    backgroundColor: colors.map(c => c + '30'),
                    borderColor: colors,
                    borderWidth: 2
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        color: '#1e40af',
                        font: {
                            size: 12,
                            weight: 'bold'
                        },
                        padding: 15
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(30, 64, 175, 0.95)',
                    titleColor: '#ffffff',
                    bodyColor: '#ffffff',
                    borderColor: '#60a5fa',
                    borderWidth: 2,
                    padding: 12,
                    callbacks: {
                        label: function(context) {
                            const idx = context.dataIndex;
                            const d = data[idx];
                            const sentiment = d.close >= d.open ? 'Bullish 📈' : 'Bearish 📉';
                            return [
                                `Open: ${formatCurrency(d.open)}`,
                                `High: ${formatCurrency(d.high)}`,
                                `Low: ${formatCurrency(d.low)}`,
                                `Close: ${formatCurrency(d.close)}`,
                                `Status: ${sentiment}`
                            ];
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    grid: {
                        color: 'rgba(30, 64, 175, 0.1)'
                    },
                    ticks: {
                        color: '#1e40af',
                        font: {
                            weight: 'bold'
                        },
                        callback: function(value) {
                            return formatCurrency(value);
                        }
                    }
                },
                x: {
                    grid: {
                        color: 'rgba(30, 64, 175, 0.05)'
                    },
                    ticks: {
                        color: '#1e40af',
                        maxRotation: 45,
                        minRotation: 45,
                        font: {
                            weight: 'bold'
                        }
                    }
                }
            }
        }
    });
}

// Update all charts with new data
function updateAllCharts(data) {
    createPriceChart(data);
    createVolumeChart(data);
    createScatterChart(data);
    createOHLCChart(data);
}