# Digital Clock - Multiple Time Zones

A beautiful, interactive web application that displays the current time in multiple time zones simultaneously.

## Features

✨ **Key Features:**
- 🌍 Display current time in multiple time zones
- 🎨 Beautiful gradient UI with smooth animations
- ⏰ Real-time clock updates every second
- ➕ Add custom time zones dynamically
- ❌ Remove added time zones
- 🔄 Reset to default time zones
- 📱 Fully responsive design (mobile-friendly)
- 🌡️ Display date and day with each time zone
- 🎯 20+ pre-configured time zones

## Included Time Zones

Default displays:
- UTC (Coordinated Universal Time)
- America/New_York (EST/EDT)
- Europe/London (GMT/BST)
- Asia/Tokyo (JST)

Additional available:
- North America: Chicago, Denver, Los Angeles, Toronto, Mexico City
- Europe: Paris, Moscow
- Asia: Dubai, India (Kolkata), Bangkok, Shanghai
- Oceania: Sydney, Auckland
- South America: São Paulo
- Africa: Cairo, Johannesburg

## How to Use

1. Open `index.html` in a web browser
2. The clock will automatically display 4 default time zones
3. **Add a time zone**: Select from the dropdown and click "+ Add"
4. **Remove a time zone**: Click the × button on any added clock card
5. **Reset**: Click "Reset to Default" to return to the original 4 zones

## Files

- `index.html` - Main HTML structure
- `style.css` - Styling and responsive design
- `script.js` - Clock logic and interactivity

## Technical Details

- Uses JavaScript's `Intl.DateTimeFormat` API for accurate timezone conversions
- Updates every 1 second using `setInterval()`
- No external dependencies required
- Pure vanilla JavaScript, HTML, and CSS
- Local storage ready for enhancements

## Browser Compatibility

Works on all modern browsers:
- Chrome/Chromium
- Firefox
- Safari
- Edge

## Future Enhancements

- 💾 Save preferred time zones to local storage
- 🌓 Dark mode toggle
- 🔔 Alarm functionality
- 📊 Time zone comparison view
- ⌚ Analog clock display
- 🎤 Voice announcements

## License

Free to use and modify!
