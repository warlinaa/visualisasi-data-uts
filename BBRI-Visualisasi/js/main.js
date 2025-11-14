// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('%c📊 VISUALISASI DATA SAHAM BBRI', 'font-size: 24px; color: #1e40af; font-weight: bold;');
    console.log('%c🏦 PT Bank Rakyat Indonesia (Persero) Tbk', 'font-size: 16px; color: #2563eb;');
    console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #60a5fa;');
    
    // Show loading state
    showLoading();
    
    // Initialize filters
    initializeFilters();
    
    // Load CSV data
    loadCSVData();
});

// Show loading indicator
function showLoading() {
    const main = document.querySelector('main');
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'loading';
    loadingDiv.id = 'loadingIndicator';
    loadingDiv.innerHTML = '⏳ Memuat data saham BBRI...';
    main.insertBefore(loadingDiv, main.firstChild);
}

// Hide loading indicator
function hideLoading() {
    const loadingDiv = document.getElementById('loadingIndicator');
    if (loadingDiv) {
        loadingDiv.remove();
    }
}

// Override the Papa.parse complete callback to hide loading
const originalLoadCSVData = loadCSVData;
loadCSVData = async function() {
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
                
                console.log('%c✅ Data berhasil dimuat!', 'color: #10b981; font-weight: bold;');
                console.log(`📈 Total data: ${rawData.length} baris`);
                console.log(`📅 Periode: ${formatDate(rawData[0].date)} - ${formatDate(rawData[rawData.length - 1].date)}`);
                
                // Hide loading
                hideLoading();
                
                // Initialize date filters
                initializeDateFilters();
                
                // Update statistics
                updateStatistics(filteredData);
                
                // Create all charts
                createAllCharts(filteredData);
                
                // Show success message
                showSuccessMessage();
            },
            error: function(error) {
                console.error('%c❌ Error parsing CSV:', 'color: #ef4444; font-weight: bold;', error);
                hideLoading();
                showError('Gagal memuat data saham BBRI. Pastikan file CSV ada di folder data/ dengan nama BBRI.csv');
            }
        });
    } catch (error) {
        console.error('%c❌ Error loading CSV:', 'color: #ef4444; font-weight: bold;', error);
        hideLoading();
        showError('Gagal memuat file CSV. Pastikan path file benar dan Anda menggunakan Live Server atau local server.');
    }
};

// Show success message
function showSuccessMessage() {
    const main = document.querySelector('main');
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.innerHTML = '✅ <strong>Data saham BBRI berhasil dimuat!</strong> Silakan eksplorasi visualisasi interaktif di bawah ini.';
    main.insertBefore(successDiv, main.firstChild);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        successDiv.style.transition = 'opacity 0.5s';
        successDiv.style.opacity = '0';
        setTimeout(() => successDiv.remove(), 500);
    }, 4000);
}

// Console info
console.log('%c💡 Fitur Website:', 'color: #2563eb; font-weight: bold;');
console.log('✓ 4 Jenis visualisasi interaktif (Line, Bar, Bubble, OHLC)');
console.log('✓ Filter berdasarkan rentang tanggal');
console.log('✓ Statistik real-time (Max, Min, Avg, Volume)');
console.log('✓ Responsive design (Mobile & Desktop)');
console.log('✓ Hover tooltip untuk detail data');
console.log('✓ Toggle visibility chart datasets');
console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #60a5fa;');

// Handle errors globally
window.addEventListener('error', function(e) {
    console.error('%c❌ Global error:', 'color: #ef4444; font-weight: bold;', e.error);
});

// Handle unhandled promise rejections
window.addEventListener('unhandledrejection', function(e) {
    console.error('%c❌ Unhandled promise rejection:', 'color: #ef4444; font-weight: bold;', e.reason);
});