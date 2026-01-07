// Islamic Calendar Script - Error Free Implementation

// Islamic months data
const islamicMonths = [
    { 
        id: 1, 
        name: "Muharram", 
        arabic: "مُحَرَّم", 
        days: 30,
        description: "The first month of the Islamic calendar. Muharram means 'forbidden' and is one of the four sacred months during which warfare is forbidden.",
        isSacred: true
    },
    { 
        id: 2, 
        name: "Safar", 
        arabic: "صَفَر", 
        days: 29,
        description: "Safar means 'void' as houses were empty while their occupants gathered food. Some consider this month unlucky, but this is not based on authentic Islamic teachings.",
        isSacred: false
    },
    { 
        id: 3, 
        name: "Rabi' al-Awwal", 
        arabic: "رَبِيع ٱلْأَوَّل", 
        days: 30,
        description: "The month of the Prophet Muhammad's birth. Rabi' al-Awwal means 'the first spring' as it usually coincides with the spring season.",
        isSacred: false
    },
    { 
        id: 4, 
        name: "Rabi' al-Thani", 
        arabic: "رَبِيع ٱلْآخِر", 
        days: 29,
        description: "Rabi' al-Thani means 'the second spring' and continues the spring theme from the previous month.",
        isSacred: false
    },
    { 
        id: 5, 
        name: "Jumada al-Awwal", 
        arabic: "جُمَادَىٰ ٱلْأُولَىٰ", 
        days: 30,
        description: "Jumada al-Awwal means 'the first of parched land' referring to dry conditions when the month was named.",
        isSacred: false
    },
    { 
        id: 6, 
        name: "Jumada al-Thani", 
        arabic: "جُمَادَىٰ ٱلْآخِرَة", 
        days: 29,
        description: "Jumada al-Thani means 'the second of parched land' continuing from the previous month.",
        isSacred: false
    },
    { 
        id: 7, 
        name: "Rajab", 
        arabic: "رَجَب", 
        days: 30,
        description: "Rajab means 'respect' and is one of the four sacred months in Islam. It's also known as Rajab al-Murajjab.",
        isSacred: true
    },
    { 
        id: 8, 
        name: "Sha'ban", 
        arabic: "شَعْبَان", 
        days: 29,
        description: "Sha'ban means 'separation' as Arabs used to disperse in search of water. It's the month before Ramadan.",
        isSacred: false
    },
    { 
        id: 9, 
        name: "Ramadan", 
        arabic: "رَمَضَان", 
        days: 30,
        description: "The month of fasting from dawn until sunset. Ramadan means 'scorching heat' as it usually falls in hot season.",
        isSacred: false
    },
    { 
        id: 10, 
        name: "Shawwal", 
        arabic: "شَوَّال", 
        days: 29,
        description: "Shawwal means 'raised' as she-camels raise their tails during this time. Eid al-Fitr is celebrated on the 1st of Shawwal.",
        isSacred: false
    },
    { 
        id: 11, 
        name: "Dhu al-Qi'dah", 
        arabic: "ذُو ٱلْقَعْدَة", 
        days: 30,
        description: "Dhu al-Qi'dah means 'the one of truce' and is one of the four sacred months. It's the month before Hajj.",
        isSacred: true
    },
    { 
        id: 12, 
        name: "Dhu al-Hijjah", 
        arabic: "ذُو ٱلْحِجَّة", 
        days: 29,
        description: "The month of Hajj pilgrimage. Dhu al-Hijjah means 'the one of pilgrimage'. Eid al-Adha is celebrated in this month.",
        isSacred: true
    }
];

// Special Islamic dates (month, day, description)
const specialDates = [
    { month: 1, day: 10, name: "Ashura", description: "Commemoration of Musa's salvation and Noah's ark landing" },
    { month: 3, day: 12, name: "Mawlid", description: "Birth of Prophet Muhammad ﷺ" },
    { month: 7, day: 27, name: "Isra & Mi'raj", description: "Night journey and ascension of Prophet Muhammad ﷺ" },
    { month: 8, day: 15, name: "Nisf Sha'ban", description: "Middle of Sha'ban, night of forgiveness" },
    { month: 9, day: 1, name: "Start of Ramadan", description: "Beginning of fasting month" },
    { month: 9, day: 27, name: "Laylat al-Qadr", description: "Night of Power (exact date may vary)" },
    { month: 10, day: 1, name: "Eid al-Fitr", description: "Festival of Breaking Fast" },
    { month: 12, day: 8, name: "Start of Hajj", description: "Beginning of Hajj pilgrimage" },
    { month: 12, day: 9, name: "Day of Arafah", description: "Day of standing at Arafah during Hajj" },
    { month: 12, day: 10, name: "Eid al-Adha", description: "Festival of Sacrifice" }
];

// Calculate Hijri date (simplified approximation)
function calculateHijriDate() {
    try {
        // Check for custom date set by admin
        const customDateStr = localStorage.getItem('islamicCalendarCustomDate');
        if (customDateStr) {
            const customDate = JSON.parse(customDateStr);
            if (customDate && customDate.day && customDate.month && customDate.year) {
                return customDate;
            }
        }
        
        // Default calculation (approximation for 2023-2024)
        const gregorianDate = new Date();
        const gregorianYear = gregorianDate.getFullYear();
        
        // Approximate conversion (simplified)
        // In a real application, use a proper Hijri conversion library
        const hijriYear = 1445; // Approximate for 2023-2024
        const hijriMonth = (gregorianDate.getMonth() + 9) % 12 + 1;
        const hijriDay = (gregorianDate.getDate() % 30) + 1;
        
        return {
            day: hijriDay,
            month: hijriMonth,
            year: hijriYear,
            isCustom: false
        };
    } catch (error) {
        console.error('Error calculating Hijri date:', error);
        // Return a default date in case of error
        return {
            day: 1,
            month: 1,
            year: 1445,
            isCustom: false
        };
    }
}

// Format Hijri date for display
function formatHijriDate(hijriDate) {
    try {
        const monthName = islamicMonths.find(m => m.id === hijriDate.month)?.name || 'Unknown';
        return `${hijriDate.day} ${monthName}, ${hijriDate.year} AH`;
    } catch (error) {
        console.error('Error formatting Hijri date:', error);
        return '1 Muharram, 1445 AH';
    }
}

// Format Gregorian date for display
function formatGregorianDate() {
    try {
        const date = new Date();
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    } catch (error) {
        console.error('Error formatting Gregorian date:', error);
        return 'Monday, January 1, 2023';
    }
}

// Get current month data
function getCurrentMonthData(monthId) {
    try {
        return islamicMonths.find(month => month.id === monthId) || islamicMonths[0];
    } catch (error) {
        console.error('Error getting month data:', error);
        return islamicMonths[0];
    }
}

// Update all date displays on user page
function updateDisplayDates() {
    try {
        const hijriDate = calculateHijriDate();
        const monthData = getCurrentMonthData(hijriDate.month);
        
        // Update Hijri date display
        const hijriDateElement = document.getElementById('current-hijri-date');
        if (hijriDateElement) {
            hijriDateElement.textContent = formatHijriDate(hijriDate);
        }
        
        // Update Gregorian date display
        const gregorianDateElement = document.getElementById('current-gregorian-date');
        if (gregorianDateElement) {
            gregorianDateElement.textContent = formatGregorianDate();
        }
        
        // Update month display
        const monthNameElement = document.getElementById('islamic-month-name');
        if (monthNameElement) {
            monthNameElement.textContent = monthData.name;
        }
        
        const monthDescElement = document.getElementById('islamic-month-description');
        if (monthDescElement) {
            monthDescElement.textContent = monthData.description;
        }
        
        const monthNumberElement = document.getElementById('month-number');
        if (monthNumberElement) {
            monthNumberElement.textContent = monthData.id;
        }
        
        const daysInMonthElement = document.getElementById('days-in-month');
        if (daysInMonthElement) {
            daysInMonthElement.textContent = monthData.days;
        }
        
        const hijriYearElement = document.getElementById('current-hijri-year');
        if (hijriYearElement) {
            hijriYearElement.textContent = `${hijriDate.year} AH`;
        }
        
        return hijriDate;
    } catch (error) {
        console.error('Error updating display dates:', error);
    }
}

// Generate calendar for a specific month
function generateCalendar(monthId = null, year = null) {
    try {
        const calendarDates = document.getElementById('calendar-dates');
        if (!calendarDates) return;
        
        // Get current date
        const hijriDate = calculateHijriDate();
        const currentMonth = monthId || hijriDate.month;
        const currentYear = year || hijriDate.year;
        const currentDay = hijriDate.day;
        
        // Get month data
        const monthData = getCurrentMonthData(currentMonth);
        
        // Update calendar title
        const calendarTitle = document.getElementById('calendar-title');
        if (calendarTitle) {
            calendarTitle.textContent = `${monthData.name} ${currentYear} AH`;
        }
        
        // Clear existing calendar
        calendarDates.innerHTML = '';
        
        // Calculate starting day (simplified - assumes 1st is Sunday for demo)
        // In reality, you would calculate based on actual moon sighting
        const startDay = 0; // 0 = Sunday, 1 = Monday, etc.
        
        // Add empty cells for days before the 1st
        for (let i = 0; i < startDay; i++) {
            const emptyCell = document.createElement('div');
            emptyCell.className = 'calendar-date other-month';
            calendarDates.appendChild(emptyCell);
        }
        
        // Add days of the month
        for (let day = 1; day <= monthData.days; day++) {
            const dateCell = document.createElement('div');
            dateCell.className = 'calendar-date';
            dateCell.textContent = day;
            dateCell.dataset.day = day;
            dateCell.dataset.month = currentMonth;
            dateCell.dataset.year = currentYear;
            
            // Check if today
            if (day === currentDay && currentMonth === hijriDate.month && currentYear === hijriDate.year) {
                dateCell.classList.add('today');
            }
            
            // Check if Friday (Jumu'ah)
            const dayOfWeek = (startDay + day - 1) % 7;
            if (dayOfWeek === 5) { // 5 = Friday
                dateCell.classList.add('weekend');
            }
            
            // Check if special Islamic date
            const isSpecialDate = specialDates.find(
                d => d.month === currentMonth && d.day === day
            );
            
            if (isSpecialDate) {
                dateCell.classList.add('special');
                dateCell.title = isSpecialDate.name + ': ' + isSpecialDate.description;
            }
            
            calendarDates.appendChild(dateCell);
        }
        
        // Fill remaining cells to complete the grid (6 rows x 7 columns = 42 cells)
        const totalCells = 42; // 6 rows x 7 columns
        const existingCells = startDay + monthData.days;
        const remainingCells = totalCells - existingCells;
        
        for (let i = 0; i < remainingCells; i++) {
            const emptyCell = document.createElement('div');
            emptyCell.className = 'calendar-date other-month';
            calendarDates.appendChild(emptyCell);
        }
    } catch (error) {
        console.error('Error generating calendar:', error);
    }
}

// Load Islamic months for display
function loadIslamicMonths() {
    try {
        const monthsGrid = document.getElementById('months-grid');
        if (!monthsGrid) return;
        
        const hijriDate = calculateHijriDate();
        const currentMonth = hijriDate.month;
        
        // Clear existing content
        monthsGrid.innerHTML = '';
        
        // Create month cards
        islamicMonths.forEach(month => {
            const monthCard = document.createElement('div');
            monthCard.className = 'month-card';
            if (month.id === currentMonth) {
                monthCard.classList.add('active');
            }
            
            monthCard.innerHTML = `
                <div class="month-header">
                    <div class="month-number">Month ${month.id}</div>
                    ${month.isSacred ? '<span class="sacred-badge">Sacred</span>' : ''}
                </div>
                <div class="month-name-small">${month.name}</div>
                <div class="month-days">
                    <i class="fas fa-calendar-day"></i>
                    <span>${month.days} days</span>
                </div>
                <div class="month-desc">${month.description.substring(0, 100)}...</div>
            `;
            
            monthsGrid.appendChild(monthCard);
        });
    } catch (error) {
        console.error('Error loading Islamic months:', error);
    }
}

// Initialize calendar with navigation
function initializeCalendar() {
    try {
        // Get current date
        const hijriDate = calculateHijriDate();
        
        // Update all displays
        updateDisplayDates();
        
        // Generate current month calendar
        generateCalendar(hijriDate.month, hijriDate.year);
        
        // Set up navigation buttons
        const prevMonthBtn = document.getElementById('prev-month-btn');
        const nextMonthBtn = document.getElementById('next-month-btn');
        
        if (prevMonthBtn) {
            prevMonthBtn.addEventListener('click', () => {
                let newMonth = hijriDate.month - 1;
                let newYear = hijriDate.year;
                
                if (newMonth < 1) {
                    newMonth = 12;
                    newYear--;
                }
                
                generateCalendar(newMonth, newYear);
            });
        }
        
        if (nextMonthBtn) {
            nextMonthBtn.addEventListener('click', () => {
                let newMonth = hijriDate.month + 1;
                let newYear = hijriDate.year;
                
                if (newMonth > 12) {
                    newMonth = 1;
                    newYear++;
                }
                
                generateCalendar(newMonth, newYear);
            });
        }
    } catch (error) {
        console.error('Error initializing calendar:', error);
    }
}

// Initialize mobile menu functionality
function initializeMobileMenu() {
    try {
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const closeMenuBtn = document.getElementById('close-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        
        if (mobileMenuBtn && mobileMenu) {
            mobileMenuBtn.addEventListener('click', () => {
                mobileMenu.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        }
        
        if (closeMenuBtn && mobileMenu) {
            closeMenuBtn.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        }
        
        // Close menu when clicking on a link
        const mobileLinks = mobileMenu?.querySelectorAll('.mobile-menu-links a');
        if (mobileLinks) {
            mobileLinks.forEach(link => {
                link.addEventListener('click', () => {
                    mobileMenu.classList.remove('active');
                    document.body.style.overflow = '';
                });
            });
        }
    } catch (error) {
        console.error('Error initializing mobile menu:', error);
    }
}

// Initialize the user website
function initializeUserWebsite() {
    try {
        // Set current year in footer
        const currentYearElement = document.getElementById('current-year');
        if (currentYearElement) {
            currentYearElement.textContent = new Date().getFullYear();
        }
        
        // Initialize the calendar
        initializeCalendar();
        
        // Load Islamic months
        loadIslamicMonths();
        
        // Initialize mobile menu
        initializeMobileMenu();
        
        // Update date every minute
        setInterval(updateDisplayDates, 60000);
        
        // Listen for storage changes (for admin updates)
        window.addEventListener('storage', function(event) {
            if (event.key === 'islamicCalendarCustomDate' || 
                event.key === 'islamicCalendarLastUpdated') {
                updateDisplayDates();
                generateCalendar();
            }
        });
        
        // Also listen for changes on the same page
        window.addEventListener('islamicDateChanged', function() {
            updateDisplayDates();
            generateCalendar();
        });
        
        console.log('Islamic Calendar website initialized successfully');
    } catch (error) {
        console.error('Error initializing user website:', error);
    }
}

// Check if we're on the user website and initialize
if (document.getElementById('current-hijri-date')) {
    document.addEventListener('DOMContentLoaded', initializeUserWebsite);
}