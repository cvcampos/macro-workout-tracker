//This utils folder holds pure functions with no UI — 
// reusable anywhere, 
// easy to test in isolation later if you ever want to.

// Returns 'YYYY-MM-DD' for a given Date object, in local time
export const toDateString = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };
  
  export const todayString = () => toDateString(new Date());
  
  // Builds an array of date strings for the last N days, oldest first
  export const buildDateRange = (numDays) => {
    const dates = [];
    for (let i = numDays - 1; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      dates.push(toDateString(d));
    }
    return dates;
  };
  
  // Formats a date string for display in the strip, e.g. { weekday: 'Mon', dayNum: 20 }
  export const formatDateLabel = (dateStr) => {
    const d = new Date(dateStr + 'T00:00:00');
    const weekday = d.toLocaleDateString('en-US', { weekday: 'short' });
    const dayNum = d.getDate();
    return { weekday, dayNum };
  };