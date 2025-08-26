$(document).ready(function(){

    // Initialize Slick Carousel for the hero slider
    $('.hero-slider').slick({
        dots: true,         // Show dot indicators
        infinite: true,     // Loop the slider
        speed: 500,         // Transition speed in ms
        fade: true,         // Use a fade effect
        cssEase: 'linear',  // CSS easing
        autoplay: true,     // Enable autoplay
        autoplaySpeed: 2000, // Time between slides in ms
        arrows: false       // Hide next/prev arrows
    });

    // Bootstrap 5 multi-level dropdown functionality
    $('.dropdown-menu a.dropdown-toggle').on('click', function(e) {
        if (!$(this).next().hasClass('show')) {
            $(this).parents('.dropdown-menu').first().find('.show').removeClass('show');
        }
        var $subMenu = $(this).next('.dropdown-menu');
        $subMenu.toggleClass('show');

        $(this).parents('li.nav-item.dropdown.show').on('hidden.bs.dropdown', function(e) {
            $('.dropdown-submenu .show').removeClass('show');
        });

        return false;
    });

});

/*
NOTE on Google Maps API:
To fully integrate Google Maps, you need to:
1. Get an API key from the Google Cloud Console.
2. Include the Google Maps JavaScript API script in your HTML file before the closing </body> tag.
   <script src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&callback=initMap" async defer></script>
3. Create an `initMap` function in this script.js file to initialize the map.

Example initMap function:
function initMap() {
    const location = { lat: 21.0070, lng: 105.8441 }; // Coordinates for HUST
    const map = new google.maps.Map(document.getElementById("map-placeholder"), {
        zoom: 15,
        center: location,
    });
    const marker = new google.maps.Marker({
        position: location,
        map: map,
    });
}

And replace the iframe in the HTML with:
<div id="map-placeholder" style="height: 200px; width: 100%;"></div>
*/