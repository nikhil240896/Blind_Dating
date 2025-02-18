const getNextWednesday = () => {
    const now = new Date();
    const dayOfWeek = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday

    let daysUntilWednesday;
    if (dayOfWeek === 3) {
        // If today is Wednesday, use today's date
        daysUntilWednesday = 0;
    } else if (dayOfWeek > 3) {
        // If today is Thursday (4) or later, set to next week's Wednesday
        daysUntilWednesday = 7 - (dayOfWeek - 3);
    } else {
        // If today is Sunday (0) to Tuesday (2), set to this week's Wednesday
        daysUntilWednesday = 3 - dayOfWeek;
    }

    now.setDate(now.getDate() + daysUntilWednesday);
    now.setHours(0, 0, 0, 0); // Set time to 00:00:00
    return now;
};



const getNextWednesdayIST = () => {
    let now = new Date(); 
    now.setHours(now.getHours() + 5, now.getMinutes() + 30); // Convert to IST

    const dayOfWeek = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    let daysUntilWednesday;

    if (dayOfWeek === 3) {
        daysUntilWednesday = 0; // If today is Wednesday, use today's date
    } else if (dayOfWeek > 3) {
        daysUntilWednesday = 7 - (dayOfWeek - 3); // If today is after Wednesday, set next week's Wednesday
    } else {
        daysUntilWednesday = 3 - dayOfWeek; // If before Wednesday, set this week's Wednesday
    }

    now.setDate(now.getDate() + daysUntilWednesday);
    now.setHours(0, 0, 0, 0); // Set to 00:00:00 IST
    return now;
};

const getNextWednesdayNew = () => {
    let date = new Date();
    let day = date.getDay();
    let daysToAdd = day <= 3 ? (3 - day) : (10 - day); // If today is Wed, keep it, otherwise find next Wed
    date.setDate(date.getDate() + daysToAdd);
    return date;
};

module.exports = { getNextWednesday, getNextWednesdayIST, getNextWednesdayNew }