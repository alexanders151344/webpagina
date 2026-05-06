const map = L.map('map').setView([51.22982, 4.41733], 16);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

const logoIcon = L.icon({
    iconUrl: 'assets/images/logo.png',
    iconSize: [50, 50]
});

const marker = L.marker([51.22982, 4.41733], {icon: logoIcon}).addTo(map);
marker.bindPopup("<b>Alexander Williams</b><br>Ellermanstraat, 2060 Antwerpen").openPopup();