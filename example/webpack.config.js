var path = require('path');

module.exports = {
  entry: path.resolve(__dirname, './index.js'),

  mode: 'development',

  output: {
    path: path.resolve(__dirname, './'),
    filename: './dist.js',
  },

  resolve: {
    modules: ['src', 'node_modules'],
    extensions: ['.js', '.jsx', '.json', '.css', '.svg'],
    alias: {
        'mapbox-gl': 'mapbox-gl/dist/mapbox-gl.js',
        'mapbox-gl-draw-cut-line-mode': 'mapbox-gl-draw-cut-line-mode/dist/index.js',
      }
  },
};

