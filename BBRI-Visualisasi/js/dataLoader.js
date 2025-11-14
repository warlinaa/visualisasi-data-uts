// Global variables
let rawData = [];
let filteredData = [];

// Load CSV data
async function loadCSVData() {
    try {
        const response = await fetch('data/BBRI.csv');
        const csvText = await response.text();
        
        Papa.parse(csvText, {
            header: true,
            dynamicTyping: true,
            skipEmptyLines: true,
            complete: function(results) {
                rawData = results.data.map(row => {
                    // Parse tanggal format YYYYMMDD (contoh: 20151110)
                    const dateStr = row.Date.toString();
                    const year = dateStr.substring(0, 4);
                    const month = dateStr.substring(4, 6);
                    const day = dateStr.substring(6, 8);
                    const formattedDate = `${year}-${month}-${day}`;
                    
                    return {
                        date: new Date(formattedDate),
                        open: parseFloat(row.Open),
                        high: parseFloat(row.High),
                        low: parseFloat(row.Low),
                        close: parseFloat(row.Close),
                        volume: parseInt(row.Volume),
                        adjustedClose: parseFloat(row.AdjustedClose)
                    };
                }).filter(row => !isNaN(row.date.getTime()));
                
                // Sort by date
                rawData.sort((a, b) => a.date - b.date);
                filteredData = [...rawData];
                
                console.log('✅ Data saham BBRI berhasil dimuat:', rawData.length, 'baris');
                
                // Initialize date filters
                initializeDateFilters();
                
                // Update statistics
                updateStatistics(filteredData);
                
                // Create all charts
                createAllCharts(filteredData);
            },
            error: function(error) {
                console.error('❌ Error parsing CSV:', error);
                showError('Gagal memuat data saham BBRI. Pastikan file CSV ada di folder data/ dengan nama BBRI.csv');
            }
        });
    } catch (error) {
        console.error('❌ Error loading CSV:', error);
        showError('Gagal memuat file CSV. Pastikan path file benar.');
    }
}

// Initialize date filter inputs
function initializeDateFilters() {
    if (rawData.length === 0) return;
    
    const startDateInput = document.getElementById('startDate');
    const endDateInput = document.getElementById('endDate');
    
    const minDate = rawData[0].date;
    const maxDate = rawData[rawData.length - 1].date;
    
    startDateInput.value = formatDateInput(minDate);
    endDateInput.value = formatDateInput(maxDate);
    
    startDateInput.min = formatDateInput(minDate);
    startDateInput.max = formatDateInput(maxDate);
    endDateInput.min = formatDateInput(minDate);
    endDateInput.max = formatDateInput(maxDate);
}

// Format date for input field
function formatDateInput(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// Format date for display
function formatDate(date) {
    return date.toLocaleDateString('id-ID', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Format number with thousand separator (short version for big numbers)
function formatNumber(num) {
    if (num >= 1000000000) {
        return (num / 1000000000).toFixed(2) + ' M'; // Miliar
    } else if (num >= 1000000) {
        return (num / 1000000).toFixed(2) + ' Jt'; // Juta
    } else if (num >= 1000) {
        return (num / 1000).toFixed(2) + ' Rb'; // Ribu
    }
    return num.toLocaleString('id-ID', {
        maximumFractionDigits: 2
    });
}

// Format currency in Rupiah
function formatCurrency(num) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(num);
}

// Update statistics
function updateStatistics(data) {
    if (data.length === 0) {
        document.getElementById('maxPrice').textContent = '-';
        document.getElementById('minPrice').textContent = '-';
        document.getElementById('avgPrice').textContent = '-';
        document.getElementById('totalVolume').textContent = '-';
        return;
    }
    
    const prices = data.map(d => d.close);
    const volumes = data.map(d => d.volume);
    
    const maxPrice = Math.max(...prices);
    const minPrice = Math.min(...prices);
    const avgPrice = prices.reduce((a, b) => a + b, 0) / prices.length;
    const totalVolume = volumes.reduce((a, b) => a + b, 0);
    
    document.getElementById('maxPrice').textContent = formatCurrency(maxPrice);
    document.getElementById('minPrice').textContent = formatCurrency(minPrice);
    document.getElementById('avgPrice').textContent = formatCurrency(avgPrice);
    document.getElementById('totalVolume').textContent = formatNumber(totalVolume);
}

// Show error message
function showError(message) {
    const main = document.querySelector('main');
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error';
    errorDiv.innerHTML = `<strong>⚠️ Error:</strong> ${message}`;
    main.insertBefore(errorDiv, main.firstChild);
}

// Get filtered data based on date range
function getFilteredData(startDate, endDate) {
    return rawData.filter(row => {
        return row.date >= startDate && row.date <= endDate;
    });
}