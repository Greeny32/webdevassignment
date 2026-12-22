var output = [];
var outtext = document.getElementById("output");
btn.addEventListener("click", geoFindMe);


function geoFindMe() {
  if (!navigator.geolocation) {
    console.log('Geolocation is not supported by your browser');
  } else {
    console.log('Locating');
    navigator.geolocation.getCurrentPosition(success, error);
  }
}

function success(position) {
  const latitude = position.coords.latitude;
  const longitude = position.coords.longitude;
  output = [longitude, latitude];
  outtext.innerHTML = output;
}

function error() {
  output.innerHTML = 'Unable to retrieve your location';
}


geoFindMe(); 