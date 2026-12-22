function calculateDays(start, end) {
    const startDate = new Date(start);
    const endDate = new Date(end);

    const difference = endDate - startDate;

    return difference / (1000 * 60 * 60 * 24);
}

export default calculateDays