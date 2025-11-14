// Initialize filter controls
function initializeFilters() {
    // Apply filter button
    document.getElementById('applyFilter').addEventListener('click', applyFilters);
    
    // Reset filter button
    document.getElementById('resetFilter').addEventListener('click', resetFilters);
    
    // Checkbox controls for price chart
    document.getElementById('showOpen').addEventListener('change', toggleDataset);
    document.getElementById('showHigh').addEventListener('change', toggleDataset);
    document.getElementById('showLow').addEventListener('change', toggleDataset);
    document.getElementById('showClose').addEventListener('change', toggleDataset);
}

// Apply filters
function applyFilters() {
    const startDateInput = document.getElementById('startDate').value;
    const endDateInput = document.getElementById('endDate').value;
    const dataType = document.getElementById('dataType').value;
    
    if (!startDateInput || !endDateInput) {
        alert('Silakan pilih tanggal mulai dan akhir');
        return;
    }
    
    const startDate = new Date(startDateInput);
    const endDate = new Date(endDateInput);
    
    if (startDate > endDate) {
        alert('Tanggal mulai harus lebih kecil dari tanggal akhir');
        return;
    }
    
    // Filter data by date range
    filteredData = getFilteredData(startDate, endDate);
    
    if (filteredData.length === 0) {
        alert('Tidak ada data dalam rentang tanggal yang dipilih');
        return;
    }
    
    console.log('Filtered data:', filteredData.length, 'rows');
    
    // Update statistics
    updateStatistics(filteredData);
    
    // Update all charts
    updateAllCharts(filteredData);
}

// Reset filters
function resetFilters() {
    // Reset to original data
    filteredData = [...rawData];
    
    // Reset date inputs
    initializeDateFilters();
    
    // Reset data type select
    document.getElementById('dataType').value = 'all';
    
    // Reset checkboxes
    document.getElementById('showOpen').checked = true;
    document.getElementById('showHigh').checked = true;
    document.getElementById('showLow').checked = true;
    document.getElementById('showClose').checked = true;
    
    // Update statistics
    updateStatistics(filteredData);
    
    // Update all charts
    updateAllCharts(filteredData);
    
    // Show all datasets in price chart
    if (priceChart) {
        priceChart.data.datasets.forEach((dataset, index) => {
            priceChart.setDatasetVisibility(index, true);
        });
        priceChart.update();
    }
}

// Toggle dataset visibility in price chart
function toggleDataset(event) {
    if (!priceChart) return;
    
    const checkboxId = event.target.id;
    const datasetMap = {
        'showOpen': 0,
        'showHigh': 1,
        'showLow': 2,
        'showClose': 3
    };
    
    const datasetIndex = datasetMap[checkboxId];
    const isVisible = event.target.checked;
    
    priceChart.setDatasetVisibility(datasetIndex, isVisible);
    priceChart.update();
}

// Quick date range buttons (optional enhancement)
function addQuickFilters() {
    const filterSection = document.querySelector('.filter-controls');
    
    const quickFiltersDiv = document.createElement('div');
    quickFiltersDiv.className = 'quick-filters';
    quickFiltersDiv.innerHTML = `
        <button class="btn-quick" data-days="7">7 Hari</button>
        <button class="btn-quick" data-days="30">30 Hari</button>
        <button class="btn-quick" data-days="90">90 Hari</button>
    `;
    
    filterSection.appendChild(quickFiltersDiv);
    
    // Add event listeners to quick filter buttons
    document.querySelectorAll('.btn-quick').forEach(btn => {
        btn.addEventListener('click', function() {
            const days = parseInt(this.dataset.days);
            applyQuickFilter(days);
        });
    });
}

// Apply quick filter
function applyQuickFilter(days) {
    if (rawData.length === 0) return;
    
    const endDate = rawData[rawData.length - 1].date;
    const startDate = new Date(endDate);
    startDate.setDate(startDate.getDate() - days);
    
    document.getElementById('startDate').value = formatDateInput(startDate);
    document.getElementById('endDate').value = formatDateInput(endDate);
    
    applyFilters();
}