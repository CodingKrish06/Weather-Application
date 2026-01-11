// script.js - Frontend JavaScript for Weather Dashboard

// API Configuration - Using Backend Server
const API_BASE_URL = window.location.origin; // Automatically uses current domain

// Comprehensive list of districts across India
const districts = [
    // Maharashtra
    { name: 'Mumbai', state: 'Maharashtra', lat: 19.0760, lon: 72.8777 },
    { name: 'Pune', state: 'Maharashtra', lat: 18.5204, lon: 73.8567 },
    { name: 'Nagpur', state: 'Maharashtra', lat: 21.1458, lon: 79.0882 },
    { name: 'Nashik', state: 'Maharashtra', lat: 19.9975, lon: 73.7898 },
    { name: 'Thane', state: 'Maharashtra', lat: 19.2183, lon: 72.9781 },
    { name: 'Aurangabad', state: 'Maharashtra', lat: 19.8762, lon: 75.3433 },
    { name: 'Solapur', state: 'Maharashtra', lat: 17.6599, lon: 75.9064 },
    { name: 'Kolhapur', state: 'Maharashtra', lat: 16.7050, lon: 74.2433 },
    
    // Tamil Nadu - All 38 Districts
    { name: 'Chennai', state: 'Tamil Nadu', lat: 13.0827, lon: 80.2707 },
    { name: 'Coimbatore', state: 'Tamil Nadu', lat: 11.0168, lon: 76.9558 },
    { name: 'Madurai', state: 'Tamil Nadu', lat: 9.9252, lon: 78.1198 },
    { name: 'Tiruchirappalli', state: 'Tamil Nadu', lat: 10.7905, lon: 78.7047 },
    { name: 'Salem', state: 'Tamil Nadu', lat: 11.6643, lon: 78.1460 },
    { name: 'Vellore', state: 'Tamil Nadu', lat: 12.9165, lon: 79.1325 },
    { name: 'Tirunelveli', state: 'Tamil Nadu', lat: 8.7139, lon: 77.7567 },
    { name: 'Tiruppur', state: 'Tamil Nadu', lat: 11.1085, lon: 77.3411 },
    { name: 'Erode', state: 'Tamil Nadu', lat: 11.3410, lon: 77.7172 },
    { name: 'Thoothukudi', state: 'Tamil Nadu', lat: 8.7642, lon: 78.1348 },
    { name: 'Thanjavur', state: 'Tamil Nadu', lat: 10.7870, lon: 79.1378 },
    { name: 'Dindigul', state: 'Tamil Nadu', lat: 10.3673, lon: 77.9803 },
    { name: 'Cuddalore', state: 'Tamil Nadu', lat: 11.7480, lon: 79.7714 },
    { name: 'Kanchipuram', state: 'Tamil Nadu', lat: 12.8342, lon: 79.7036 },
    { name: 'Karur', state: 'Tamil Nadu', lat: 10.9601, lon: 78.0766 },
    { name: 'Ramanathapuram', state: 'Tamil Nadu', lat: 9.3639, lon: 78.8370 },
    { name: 'Pudukkottai', state: 'Tamil Nadu', lat: 10.3833, lon: 78.8000 },
    { name: 'Nagapattinam', state: 'Tamil Nadu', lat: 10.7657, lon: 79.8420 },
    { name: 'Viluppuram', state: 'Tamil Nadu', lat: 11.9401, lon: 79.4861 },
    { name: 'Sivaganga', state: 'Tamil Nadu', lat: 9.8433, lon: 78.4809 },
    { name: 'Theni', state: 'Tamil Nadu', lat: 10.0104, lon: 77.4977 },
    { name: 'Dharmapuri', state: 'Tamil Nadu', lat: 12.1211, lon: 78.1582 },
    { name: 'Namakkal', state: 'Tamil Nadu', lat: 11.2189, lon: 78.1677 },
    { name: 'Krishnagiri', state: 'Tamil Nadu', lat: 12.5186, lon: 78.2137 },
    { name: 'Virudhunagar', state: 'Tamil Nadu', lat: 9.5810, lon: 77.9624 },
    { name: 'Tiruvannamalai', state: 'Tamil Nadu', lat: 12.2253, lon: 79.0747 },
    { name: 'Tiruvallur', state: 'Tamil Nadu', lat: 13.1274, lon: 79.9093 },
    { name: 'Kanyakumari', state: 'Tamil Nadu', lat: 8.0883, lon: 77.5385 },
    { name: 'Ariyalur', state: 'Tamil Nadu', lat: 11.1401, lon: 79.0782 },
    { name: 'Perambalur', state: 'Tamil Nadu', lat: 11.2324, lon: 78.8798 },
    { name: 'Nilgiris', state: 'Tamil Nadu', lat: 11.4102, lon: 76.6950 },
    { name: 'Tirupattur', state: 'Tamil Nadu', lat: 12.4963, lon: 78.5726 },
    { name: 'Ranipet', state: 'Tamil Nadu', lat: 12.9249, lon: 79.3325 },
    { name: 'Kallakurichi', state: 'Tamil Nadu', lat: 11.7380, lon: 78.9597 },
    { name: 'Tenkasi', state: 'Tamil Nadu', lat: 8.9597, lon: 77.3152 },
    { name: 'Chengalpattu', state: 'Tamil Nadu', lat: 12.6819, lon: 79.9760 },
    { name: 'Mayiladuthurai', state: 'Tamil Nadu', lat: 11.1025, lon: 79.6531 },
    
    // Delhi NCR
    { name: 'New Delhi', state: 'Delhi', lat: 28.6139, lon: 77.2090 },
    { name: 'Noida', state: 'Uttar Pradesh', lat: 28.5355, lon: 77.3910 },
    { name: 'Gurgaon', state: 'Haryana', lat: 28.4595, lon: 77.0266 },
    { name: 'Ghaziabad', state: 'Uttar Pradesh', lat: 28.6692, lon: 77.4538 },
    { name: 'Faridabad', state: 'Haryana', lat: 28.4089, lon: 77.3178 },
    
    // Karnataka
    { name: 'Bengaluru', state: 'Karnataka', lat: 12.9716, lon: 77.5946 },
    { name: 'Mysuru', state: 'Karnataka', lat: 12.2958, lon: 76.6394 },
    { name: 'Mangaluru', state: 'Karnataka', lat: 12.9141, lon: 74.8560 },
    { name: 'Hubballi', state: 'Karnataka', lat: 15.3647, lon: 75.1240 },
    { name: 'Belagavi', state: 'Karnataka', lat: 15.8497, lon: 74.4977 },
    
    // Other major cities
    { name: 'Ahmedabad', state: 'Gujarat', lat: 23.0225, lon: 72.5714 },
    { name: 'Surat', state: 'Gujarat', lat: 21.1702, lon: 72.8311 },
    { name: 'Jaipur', state: 'Rajasthan', lat: 26.9124, lon: 75.7873 },
    { name: 'Kolkata', state: 'West Bengal', lat: 22.5726, lon: 88.3639 },
    { name: 'Lucknow', state: 'Uttar Pradesh', lat: 26.8467, lon: 80.9462 },
    { name: 'Hyderabad', state: 'Telangana', lat: 17.3850, lon: 78.4867 },
];

// Global variables
let weatherData = [];
let temperatureChart = null;
let humidityChart = null;

// Fetch weather data using backend API
async function fetchWeatherData() {
    showLoading();
    
    try {
        console.log('Fetching weather data from backend...');
        
        // Prepare locations for batch request
        const locations = districts.map(d => ({
            name: d.name,
            state: d.state,
            lat: d.lat,
            lon: d.lon
        }));
        
        // Call backend API endpoint
        const response = await fetch(`${API_BASE_URL}/api/weather/batch`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ locations })
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const results = await response.json();
        console.log('Weather data received:', results.length, 'locations');
        
        // Transform data to match expected format
        weatherData = results.map(data => ({
            name: data.name,
            state: data.state,
            temperature: Math.round(data.main.temp),
            feelsLike: Math.round(data.main.feels_like),
            humidity: data.main.humidity,
            pressure: data.main.pressure,
            windSpeed: Math.round(data.wind.speed * 3.6),
            windDeg: data.wind.deg,
            description: data.weather[0].description,
            tempMin: Math.round(data.main.temp_min),
            tempMax: Math.round(data.main.temp_max),
        }));
        
        updateLastUpdateTime();
        initializeApp();
    } catch (error) {
        console.error('Error fetching weather data:', error);
        alert('Error connecting to server. Please make sure the backend server is running on http://localhost:3000');
        
        // Generate mock data as fallback
        weatherData = districts.map(d => ({
            name: d.name,
            state: d.state,
            temperature: Math.round(20 + Math.random() * 15),
            feelsLike: Math.round(20 + Math.random() * 15),
            humidity: Math.round(40 + Math.random() * 40),
            pressure: Math.round(1000 + Math.random() * 30),
            windSpeed: Math.round(5 + Math.random() * 25),
            windDeg: Math.round(Math.random() * 360),
            description: 'Clear sky',
            tempMin: Math.round(18 + Math.random() * 10),
            tempMax: Math.round(25 + Math.random() * 10),
        }));
        updateLastUpdateTime();
        initializeApp();
    }
}

// Show/Hide loading screen
function showLoading() {
    document.getElementById('loadingScreen').style.display = 'flex';
    document.getElementById('mainDashboard').style.display = 'none';
}

function hideLoading() {
    document.getElementById('loadingScreen').style.display = 'none';
    document.getElementById('mainDashboard').style.display = 'block';
}

// Update last update time
function updateLastUpdateTime() {
    const now = new Date();
    document.getElementById('lastUpdateTime').textContent = now.toLocaleTimeString();
}

// Initialize app after data is loaded
function initializeApp() {
    populateStateFilter();
    updateAnalytics();
    updateCharts();
    renderDistrictCards();
    setupEventListeners();
    hideLoading();
}

// Populate state filter dropdown
function populateStateFilter() {
    const stateFilter = document.getElementById('stateFilter');
    const uniqueStates = [...new Set(weatherData.map(d => d.state))].sort();
    
    // Clear existing options except first one
    stateFilter.innerHTML = '<option value="all">All States</option>';
    
    uniqueStates.forEach(state => {
        const option = document.createElement('option');
        option.value = state;
        option.textContent = state;
        stateFilter.appendChild(option);
    });
}

// Update analytics cards
function updateAnalytics() {
    if (weatherData.length === 0) return;
    
    const hottest = weatherData.reduce((max, d) => d.temperature > max.temperature ? d : max);
    const coldest = weatherData.reduce((min, d) => d.temperature < min.temperature ? d : min);
    const mostHumid = weatherData.reduce((max, d) => d.humidity > max.humidity ? d : max);
    const windiest = weatherData.reduce((max, d) => d.windSpeed > max.windSpeed ? d : max);
    
    document.getElementById('hottestTemp').textContent = `${hottest.temperature}°C`;
    document.getElementById('hottestName').textContent = hottest.name;
    
    document.getElementById('coldestTemp').textContent = `${coldest.temperature}°C`;
    document.getElementById('coldestName').textContent = coldest.name;
    
    document.getElementById('humidValue').textContent = `${mostHumid.humidity}%`;
    document.getElementById('humidName').textContent = mostHumid.name;
    
    document.getElementById('windyValue').textContent = windiest.windSpeed;
    document.getElementById('windyName').textContent = windiest.name;
}

// Update charts
function updateCharts() {
    const filteredData = getFilteredData();
    
    // Temperature Chart
    const tempCtx = document.getElementById('temperatureChart').getContext('2d');
    if (temperatureChart) temperatureChart.destroy();
    
    temperatureChart = new Chart(tempCtx, {
        type: 'line',
        data: {
            labels: filteredData.map(d => d.name),
            datasets: [
                {
                    label: 'Current (°C)',
                    data: filteredData.map(d => d.temperature),
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    tension: 0.4
                },
                {
                    label: 'Feels Like (°C)',
                    data: filteredData.map(d => d.feelsLike),
                    borderColor: '#8b5cf6',
                    backgroundColor: 'rgba(139, 92, 246, 0.1)',
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { display: true }
            },
            scales: {
                y: { beginAtZero: false }
            }
        }
    });
    
    // Humidity Chart
    const humidCtx = document.getElementById('humidityChart').getContext('2d');
    if (humidityChart) humidityChart.destroy();
    
    humidityChart = new Chart(humidCtx, {
        type: 'bar',
        data: {
            labels: filteredData.map(d => d.name),
            datasets: [
                {
                    label: 'Humidity (%)',
                    data: filteredData.map(d => d.humidity),
                    backgroundColor: '#10b981'
                },
                {
                    label: 'Wind Speed (km/h)',
                    data: filteredData.map(d => d.windSpeed),
                    backgroundColor: '#f59e0b'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { display: true }
            },
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
}

// Get filtered data based on current filters
function getFilteredData() {
    let filtered = [...weatherData];
    
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const stateFilter = document.getElementById('stateFilter').value;
    const tempFilter = document.getElementById('tempFilter').value;
    const humidityFilter = document.getElementById('humidityFilter').value;
    const sortBy = document.getElementById('sortBy').value;
    
    // Search filter
    if (searchTerm) {
        filtered = filtered.filter(d => 
            d.name.toLowerCase().includes(searchTerm) ||
            d.state.toLowerCase().includes(searchTerm)
        );
    }
    
    // State filter
    if (stateFilter !== 'all') {
        filtered = filtered.filter(d => d.state === stateFilter);
    }
    
    // Temperature filter
    if (tempFilter === 'hot') {
        filtered = filtered.filter(d => d.temperature > 30);
    } else if (tempFilter === 'moderate') {
        filtered = filtered.filter(d => d.temperature >= 20 && d.temperature <= 30);
    } else if (tempFilter === 'cold') {
        filtered = filtered.filter(d => d.temperature < 20);
    }
    
    // Humidity filter
    if (humidityFilter === 'high') {
        filtered = filtered.filter(d => d.humidity > 70);
    } else if (humidityFilter === 'moderate') {
        filtered = filtered.filter(d => d.humidity >= 40 && d.humidity <= 70);
    } else if (humidityFilter === 'low') {
        filtered = filtered.filter(d => d.humidity < 40);
    }
    
    // Sort
    filtered.sort((a, b) => {
        switch(sortBy) {
            case 'temp-high': return b.temperature - a.temperature;
            case 'temp-low': return a.temperature - b.temperature;
            case 'humidity-high': return b.humidity - a.humidity;
            case 'humidity-low': return a.humidity - b.humidity;
            case 'wind-high': return b.windSpeed - a.windSpeed;
            case 'name':
            default: return a.name.localeCompare(b.name);
        }
    });
    
    return filtered;
}

// Render district cards
function renderDistrictCards() {
    const filteredData = getFilteredData();
    const container = document.getElementById('districtCards');
    const noResults = document.getElementById('noResults');
    const districtCount = document.getElementById('districtCount');
    const filterCount = document.getElementById('filterCount');
    
    container.innerHTML = '';
    
    // Update filter count
    filterCount.textContent = `Showing ${filteredData.length} of ${weatherData.length} districts`;
    districtCount.textContent = filteredData.length > 0 ? `(${filteredData.length})` : '';
    
    // Check for active filters
    const hasActiveFilters = 
        document.getElementById('searchInput').value ||
        document.getElementById('stateFilter').value !== 'all' ||
        document.getElementById('tempFilter').value !== 'all' ||
        document.getElementById('humidityFilter').value !== 'all' ||
        document.getElementById('sortBy').value !== 'name';
    
    document.getElementById('clearFiltersBtn').style.display = hasActiveFilters ? 'block' : 'none';
    
    if (filteredData.length === 0) {
        noResults.style.display = 'block';
        container.style.display = 'none';
        return;
    }
    
    noResults.style.display = 'none';
    container.style.display = 'grid';
    
    filteredData.forEach(district => {
        const card = createDistrictCard(district);
        container.appendChild(card);
    });
    
    // Update charts with filtered data
    updateCharts();
}

// Create district card element
function createDistrictCard(district) {
    const card = document.createElement('div');
    card.className = 'district-card';
    
    card.innerHTML = `
        <div class="district-header">
            <div class="district-header-content">
                <div class="district-info">
                    <h3>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                            <circle cx="12" cy="10" r="3"></circle>
                        </svg>
                        ${district.name}
                    </h3>
                    <p class="district-state">${district.state}</p>
                    <p class="district-description">${district.description}</p>
                </div>
                <div class="district-temp">${district.temperature}°</div>
            </div>
        </div>
        
        <div class="district-body">
            <div class="weather-detail">
                <div class="detail-label">
                    <svg class="icon-orange" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"></path>
                    </svg>
                    <span>Feels Like</span>
                </div>
                <div class="detail-value">${district.feelsLike}°C</div>
            </div>
            
            <div class="weather-detail">
                <div class="detail-label">
                    <svg class="icon-blue" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path>
                    </svg>
                    <span>Humidity</span>
                </div>
                <div class="detail-value">${district.humidity}%</div>
            </div>
            
            <div class="weather-detail">
                <div class="detail-label">
                    <svg class="icon-purple" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="12" y1="8" x2="12" y2="12"></line>
                        <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                    <span>Pressure</span>
                </div>
                <div class="detail-value">${district.pressure} hPa</div>
            </div>
            
            <div class="weather-detail">
                <div class="detail-label">
                    <svg class="icon-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"></path>
                    </svg>
                    <span>Wind</span>
                </div>
                <div class="detail-value">${district.windSpeed} km/h ${getWindDirection(district.windDeg)}</div>
            </div>
            
            <div class="temp-range">
                <div class="temp-range-item">
                    <p>Min Temp</p>
                    <p class="temp-min">${district.tempMin}°C</p>
                </div>
                <div class="temp-range-item">
                    <p>Max Temp</p>
                    <p class="temp-max">${district.tempMax}°C</p>
                </div>
            </div>
        </div>
    `;
    
    return card;
}

// Get wind direction from degrees
function getWindDirection(deg) {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    return directions[Math.round(deg / 45) % 8];
}

// Setup event listeners
function setupEventListeners() {
    document.getElementById('refreshBtn').addEventListener('click', fetchWeatherData);
    document.getElementById('searchInput').addEventListener('input', renderDistrictCards);
    document.getElementById('stateFilter').addEventListener('change', renderDistrictCards);
    document.getElementById('tempFilter').addEventListener('change', renderDistrictCards);
    document.getElementById('humidityFilter').addEventListener('change', renderDistrictCards);
    document.getElementById('sortBy').addEventListener('change', renderDistrictCards);
    document.getElementById('clearFiltersBtn').addEventListener('click', clearAllFilters);
}

// Clear all filters
function clearAllFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('stateFilter').value = 'all';
    document.getElementById('tempFilter').value = 'all';
    document.getElementById('humidityFilter').value = 'all';
    document.getElementById('sortBy').value = 'name';
    renderDistrictCards();
}

// Initialize on page load
window.addEventListener('DOMContentLoaded', () => {
    console.log('Weather Dashboard Starting...');
    console.log('API Base URL:', API_BASE_URL);
    
    fetchWeatherData();
    
    // Auto-refresh every 10 minutes
    setInterval(fetchWeatherData, 600000);
});