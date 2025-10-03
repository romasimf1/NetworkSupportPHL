// Calendar Module - Календарь для бронирования

// Booking Calendar Class
class BookingCalendar {
    constructor() {
        this.currentDate = new Date();
        this.selectedDate = null;
        this.selectedTime = null;
        this.init();
    }

    init() {
        this.renderCalendar();
        this.bindEvents();
    }

    renderCalendar() {
        const currentMonthElement = document.getElementById('currentMonth');
        const calendarDatesElement = document.getElementById('calendarDates');

        if (!currentMonthElement || !calendarDatesElement) {
            return;
        }

        // Update month/year display
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                          'July', 'August', 'September', 'October', 'November', 'December'];
        currentMonthElement.textContent = `${monthNames[this.currentDate.getMonth()]} ${this.currentDate.getFullYear()}`;

        // Clear previous dates
        calendarDatesElement.innerHTML = '';

        // Get first day of month and total days
        const firstDay = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), 1);
        const lastDay = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() + 1, 0);
        const today = new Date();

        // Add empty cells for days before first day of month
        for (let i = 0; i < firstDay.getDay(); i++) {
            const emptyCell = document.createElement('div');
            emptyCell.className = 'calendar-date disabled';
            calendarDatesElement.appendChild(emptyCell);
        }

        // Add days of month
        for (let day = 1; day <= lastDay.getDate(); day++) {
            const dateCell = document.createElement('div');
            dateCell.className = 'calendar-date';
            dateCell.textContent = day;

            const currentDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), day);
            const isToday = currentDate.toDateString() === today.toDateString();
            const isPast = currentDate < new Date(today.getFullYear(), today.getMonth(), today.getDate(), 0, 0, 0, 0);
            const isWeekend = currentDate.getDay() === 0 || currentDate.getDay() === 6;

            if (isToday) {
                dateCell.classList.add('today');
            }

            if (isPast) {
                dateCell.classList.add('disabled');
            } else if (isWeekend) {
                // Allow weekend booking but mark differently if needed
                dateCell.classList.add('weekend');
            }

            dateCell.addEventListener('click', () => {
                if (!dateCell.classList.contains('disabled')) {
                    this.selectDate(currentDate);
                }
            });

            calendarDatesElement.appendChild(dateCell);
        }
    }

    selectDate(date) {
        // Remove previous selection
        document.querySelectorAll('.calendar-date.selected').forEach(el => {
            el.classList.remove('selected');
        });

        // Add selection to clicked date
        event.target.classList.add('selected');
        this.selectedDate = date;

        this.updateSelectedDateTime();
        this.enableTimeSlots();
    }

    selectTime(time) {
        // Remove previous selection
        document.querySelectorAll('.time-slot.selected').forEach(el => {
            el.classList.remove('selected');
        });

        // Add selection to clicked time
        event.target.classList.add('selected');
        this.selectedTime = time;

        this.updateSelectedDateTime();
    }

    updateSelectedDateTime() {
        const selectedDateTimeElement = document.getElementById('selectedDateTime');

        if (selectedDateTimeElement) {
            if (this.selectedDate && this.selectedTime) {
                const dateStr = this.selectedDate.toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                });
                selectedDateTimeElement.textContent = `${dateStr} at ${this.selectedTime}`;
            } else if (this.selectedDate) {
                const dateStr = this.selectedDate.toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                });
                selectedDateTimeElement.textContent = `${dateStr} (select time)`;
            } else {
                selectedDateTimeElement.textContent = 'No date/time selected';
            }
        }
    }

    enableTimeSlots() {
        const timeSlots = document.querySelectorAll('.time-slot');
        timeSlots.forEach(slot => {
            if (!slot.classList.contains('disabled')) {
                slot.addEventListener('click', () => this.selectTime(slot.textContent));
            }
        });
    }

    bindEvents() {
        // Navigation buttons
        const prevMonthBtn = document.getElementById('prevMonth');
        const nextMonthBtn = document.getElementById('nextMonth');

        if (prevMonthBtn) {
            prevMonthBtn.addEventListener('click', () => {
                this.currentDate.setMonth(this.currentDate.getMonth() - 1);
                this.renderCalendar();
            });
        }

        if (nextMonthBtn) {
            nextMonthBtn.addEventListener('click', () => {
                this.currentDate.setMonth(this.currentDate.getMonth() + 1);
                this.renderCalendar();
            });
        }
    }
}

// Export calendar class and initialization function
export { BookingCalendar };
export function initCalendar() {
    const calendarDatesElement = document.getElementById('calendarDates');
    if (calendarDatesElement) {
        return new BookingCalendar();
    }
    return null;
}
