fetch('dummy-route.json')
  .then(res => res.json())
  .then(routePoints => {
    // Initialize Leaflet map centered on first point
    const firstPoint = routePoints[0];
    const map = L.map('map').setView([firstPoint.lat, firstPoint.lng], 16);

    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: 'Map data © <a href="https://openstreetmap.org">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Draw route polyline
    const latLngs = routePoints.map(pt => [pt.lat, pt.lng]);
    const polyline = L.polyline(latLngs, {color: 'blue', weight: 5}).addTo(map);
    map.fitBounds(polyline.getBounds());

    // Vehicle icon
    const vehicleIcon = L.icon({
      iconUrl: 'https://cdn-icons-png.flaticon.com/512/61/61088.png',
      iconSize: [36,36],
      iconAnchor: [18,18],
      popupAnchor: [0, -18]
    });

    let marker = L.marker([firstPoint.lat, firstPoint.lng], {icon: vehicleIcon}).addTo(map);

    // Animate marker
    let idx = 0;
    function moveVehicle() {
      if (idx < routePoints.length) {
        marker.setLatLng([routePoints[idx].lat, routePoints[idx].lng]);
        idx++;
        setTimeout(moveVehicle, 1000); // move every 1 second
      }
    }
    moveVehicle();
  })
  .catch(error => {
    alert('Error loading route data. Please ensure you are using Live Server in VS Code and the dummy-route.json file is in the correct folder.');
    console.error(error);
  });
