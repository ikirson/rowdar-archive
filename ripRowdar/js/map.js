const pubnub = new PubNub({
    publishKey: 'pub-c-b34ec225-e227-4a75-b8b7-45958644f07f',
    subscribeKey: 'sub-c-1a48de9d-bfef-4c59-b911-5f400664dc60',
    uuid: 'web-tracker'
});

const channel = 'gps-tracker';
let map, marker;

function initMap() {
  const defaultLoc = { lat: 42.372240525186385, lng: -71.1336323150142 };
  map = new google.maps.Map(document.getElementById('map'), {
    center: defaultLoc,
    zoom: 16,
    disableDefaultUI: true,
    mapTypeId: google.maps.MapTypeId.SATELLITE,
    styles: []
  });

  marker = new google.maps.Marker({
    position: defaultLoc,
    map: map,
    title: "GPS Tracker"
  });
}

window.onload = () => {
  initMap();
  pubnub.subscribe({ channels: [channel] });
  pubnub.addListener({
    message: function(event) {
      const { latitude, longitude } = event.message;
      if (latitude && longitude) {
        const newPos = { lat: latitude, lng: longitude };
        marker.setPosition(newPos);
        map.setCenter(newPos);
        map.setZoom(16);
      }
    }
  });
};