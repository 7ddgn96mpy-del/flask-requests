// Default time zones to display on load
const DEFAULT_TIMEZONES = [
    'UTC',
    'America/New_York',
    'Europe/London',
    'Asia/Tokyo'
];

// Current active time zones
let activeTimezones = [...DEFAULT_TIMEZONES];

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    renderClocks();
    updateClocks();
    // Update every 1 second
    setInterval(updateClocks, 1000);
});

/**
 * Get the current time in a specific timezone
 * @param {string} timezone - IANA timezone identifier
 * @returns {Object} Object with time, date, and day
 */
function getTimeInTimezone(timezone) {
    const now = new Date();
    
    try {
        const formatter = new Intl.DateTimeFormat('en-US', {
            timeZone: timezone,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false,
        });

        const dateFormatter = new Intl.DateTimeFormat('en-US', {
            timeZone: timezone,
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });

        const time = formatter.format(now);
        const date = dateFormatter.format(now);

        return {
            time: time,
            date: date,
            timezone: getTimezoneLabel(timezone)
        };
    } catch (error) {
        console.error(`Invalid timezone: ${timezone}`, error);
        return null;
    }
}

/**
 * Get a readable label for the timezone
 * @param {string} timezone - IANA timezone identifier
 * @returns {string} Formatted timezone label
 */
function getTimezoneLabel(timezone) {
    if (timezone === 'UTC') return 'UTC';
    
    // Format: "City (Abbreviation)" from the timezone string
    const parts = timezone.split('/');
    const city = parts[parts.length - 1].replace(/_/g, ' ');
    
    return city;
}

/**
 * Render all clock cards to the DOM
 */
function renderClocks() {
    const grid = document.getElementById('clocksGrid');
    grid.innerHTML = '';

    activeTimezones.forEach((tz, index) => {
        const timeData = getTimeInTimezone(tz);
        if (!timeData) return;

        const card = document.createElement('div');
        card.className = `clock-card ${DEFAULT_TIMEZONES.includes(tz) ? 'default' : ''}`;
        card.innerHTML = `
            ${!DEFAULT_TIMEZONES.includes(tz) ? `<button class="remove-btn" onclick="removeTimezone('${tz}')">×</button>` : ''}
            <div class="timezone-name">${timeData.timezone}</div>
            <div class="time-display" data-timezone="${tz}">${timeData.time}</div>
            <div class="date-display">${timeData.date}</div>
        `;
        grid.appendChild(card);
    });
}

/**
 * Update all clock displays with current time
 */
function updateClocks() {
    activeTimezones.forEach(tz => {
        const timeData = getTimeInTimezone(tz);
        if (!timeData) return;

        const timeElement = document.querySelector(`[data-timezone="${tz}"]`);
        if (timeElement) {
            timeElement.textContent = timeData.time;
        }
    });
}

/**
 * Add a new timezone to the display
 */
function addTimezone() {
    const select = document.getElementById('timezoneSelect');
    const timezone = select.value;

    if (!timezone) {
        alert('Please select a timezone');
        return;
    }

    if (activeTimezones.includes(timezone)) {
        alert('This timezone is already displayed');
        select.value = '';
        return;
    }

    activeTimezones.push(timezone);
    renderClocks();
    select.value = '';
}

/**
 * Remove a timezone from the display
 * @param {string} timezone - IANA timezone identifier
 */
function removeTimezone(timezone) {
    activeTimezones = activeTimezones.filter(tz => tz !== timezone);
    renderClocks();
}

/**
 * Reset to default timezones
 */
function resetToDefault() {
    activeTimezones = [...DEFAULT_TIMEZONES];
    document.getElementById('timezoneSelect').value = '';
    renderClocks();
}

// Allow adding timezone with Enter key
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('timezoneSelect').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTimezone();
        }
    });
});
