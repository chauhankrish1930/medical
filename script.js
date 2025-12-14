document.getElementById('find-hospitals-btn').addEventListener('click', function() {
    const status = document.getElementById('status');

    if (navigator.geolocation) {
        status.textContent = 'Locating you...';
        navigator.geolocation.getCurrentPosition(successCallback, errorCallback);
    } else {
        status.textContent = 'Geolocation is not supported by your browser.';
    }
});

function successCallback(position) {
    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;
    const status = document.getElementById('status');

    status.textContent = 'Location found. Opening Google Maps...';

    // The Google Maps URL to search for hospitals near the user's location
    const googleMapsUrl = `www.google.com{latitude},${longitude},15z`;

    // Open the URL in a new tab/window
    window.open(googleMapsUrl, '_blank');
}

function errorCallback(error) {
    const status = document.getElementById('status');
    switch(error.code) {
        case error.PERMISSION_DENIED:
            status.textContent = 'User denied the request for Geolocation.';
            break;
        case error.POSITION_UNAVAILABLE:
            status.textContent = 'Location information is unavailable.';
            break;
        case error.TIMEOUT:
            status.textContent = 'The request to get user location timed out.';
            break;
        case error.UNKNOWN_ERROR:
            status.textContent = 'An unknown error occurred.';
            break;
    }
}