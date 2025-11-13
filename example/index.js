const mapboxgl = require('mapbox-gl');
import MapboxDraw from '@mapbox/mapbox-gl-draw'
const CutLineMode  = require('mapbox-gl-draw-cut-line-mode');

mapboxgl.accessToken = 'pk.eyJ1IjoiZWZ0YXMiLCJhIjoiY2lucTZ5aG4yMDBldHdkbHlsMjQzdjZxMyJ9.cXYdfn3FPzAClmeQUDVQCg';
var map = new mapboxgl.Map({
  container: 'map',
  style: 'mapbox://styles/mapbox/satellite-v9',
  center: [-58.381944,-34.599722],
  zoom: 13
});

const Draw = new MapboxDraw({
  modes: Object.assign(MapboxDraw.modes, {
    cut_line: CutLineMode
  })
});


// window.draw = new MapboxDraw({
//   displayControlsDefault: false,
//   controls: {
//     line_string: true,
//   },
//   modes: modes
// });

map.addControl(Draw);

map.on('load', function(){
  map.on('draw.create', handleEvent);
  map.on('draw.delete', handleEvent);

  function handleEvent(e) {
    console.log(e);
  }

  const cutLine = document.getElementById('cutLine');
  cutLine.onclick = function () {
    console.log('click 1');
    Draw.changeMode('cut_line');
  };
});
