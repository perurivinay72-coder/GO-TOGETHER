document.addEventListener('DOMContentLoaded', () => {
    console.log('RideShare application loaded.');

    const findRideForm = document.getElementById('find-ride-form');
    if (findRideForm) {
        findRideForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const leavingFrom = document.getElementById('leaving-from').value;
            const goingTo = document.getElementById('going-to').value;
            console.log(`Searching for rides from ${leavingFrom} to ${goingTo}`);
            alert(`Searching for rides from ${leavingFrom} to ${goingTo}`);
            // Add actual search logic here
        });
    }

    const offerRideForm = document.getElementById('offer-ride-form');
    if (offerRideForm) {
        offerRideForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const departure = document.getElementById('departure').value;
            const destination = document.getElementById('destination').value;
            console.log(`Publishing ride from ${departure} to ${destination}`);
            alert(`Ride offered successfully from ${departure} to ${destination}!`);
            // Add actual publish logic here
        });
    }
});
