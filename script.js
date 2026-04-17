document.addEventListener('DOMContentLoaded', () => {
    const clockDisplay = document.getElementById('clock-display');
    const cityInput = document.getElementById('city-input');
    const addCityButton = document.getElementById('add-city-button');
    const errorMessage = document.getElementById('error-message');
    const currentYearSpan = document.getElementById('current-year');

    // Set current year in footer
    currentYearSpan.textContent = new Date().getFullYear();

    // Pre-defined list of cities with common IANA time zones for simplicity
    // In a real application, you might use a more robust time zone API.
    const availableCities = {
        'london': 'Europe/London',
        'new york': 'America/New_York',
        'tokyo': 'Asia/Tokyo',
        'sydney': 'Australia/Sydney',
        'dubai': 'Asia/Dubai',
        'paris': 'Europe/Paris',
        'los angeles': 'America/Los_Angeles',
        'berlin': 'Europe/Berlin',
        'shanghai': 'Asia/Shanghai',
        'moscow': 'Europe/Moscow'
    };

    let selectedTimezones = JSON.parse(localStorage.getItem('selectedTimezones')) || ['America/New_York', 'Europe/London'];

    function formatTime(date, timeZone) {
        return new Intl.DateTimeFormat('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            timeZone: timeZone,
            hour12: false // 24-hour format
        }).format(date);
    }

    function formatDate(date, timeZone) {
        return new Intl.DateTimeFormat('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            timeZone: timeZone
        }).format(date);
    }

    function renderClocks() {
        clockDisplay.innerHTML = '<h2>Current Time Zones</h2>';
        selectedTimezones.forEach(tz => {
            const now = new Date();
            const city = Object.keys(availableCities).find(key => availableCities[key] === tz) || tz.split('/').pop().replace(/_/g, ' ');
            const time = formatTime(now, tz);
            const date = formatDate(now, tz);

            const clockCard = document.createElement('div');
            clockCard.classList.add('clock-card');
            clockCard.innerHTML = `
                <h3>${city}</h3>
                <div>
                    <div class="time">${time}</div>
                    <div class="date">${date}</div>
                </div>
            `;
            clockDisplay.appendChild(clockCard);
        });
    }

    function addCity() {
        const inputCity = cityInput.value.trim().toLowerCase();
        errorMessage.textContent = ''; // Clear previous errors

        if (inputCity === '') {
            errorMessage.textContent = 'Please enter a city.';
            return;
        }

        const timezone = availableCities[inputCity];

        if (timezone) {
            if (!selectedTimezones.includes(timezone)) {
                selectedTimezones.push(timezone);
                localStorage.setItem('selectedTimezones', JSON.stringify(selectedTimezones));
                renderClocks();
                cityInput.value = '';
            } else {
                errorMessage.textContent = `Time for ${inputCity} is already displayed.`;
            }
        } else {
            errorMessage.textContent = `Could not find a timezone for "${inputCity}". Try one of these: ${Object.keys(availableCities).join(', ')}.`;
        }
    }

    addCityButton.addEventListener('click', addCity);
    cityInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            addCity();
        }
    });

    // Initial render and update every second
    renderClocks();
    setInterval(renderClocks, 1000);
});