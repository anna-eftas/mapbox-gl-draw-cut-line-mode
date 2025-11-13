"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _helpers = require("@turf/helpers");
var _nearestPointOnLine = _interopRequireDefault(require("@turf/nearest-point-on-line"));
var _lineSplit = _interopRequireDefault(require("@turf/line-split"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
var CutLineMode = {
  onSetup: function onSetup(opts) {
    var state = {};
    return state;
  },
  onClick: function onClick(state, e) {
    var _this = this;
    var features = this.featuresAt(e);

    // We take the first LineString
    var feature = features.find(function (f) {
      return f.geometry.type == "LineString";
    });
    if (!feature) return;
    var id = feature.properties.id;
    var actualFeature = this.getFeature(id);
    var line = (0, _helpers.lineString)(actualFeature.coordinates);
    var cursorAt = (0, _helpers.point)([e.lngLat.lng, e.lngLat.lat]);
    var snapped = (0, _nearestPointOnLine["default"])(line, cursorAt);
    var featureCollection = (0, _lineSplit["default"])(line, snapped);
    this.deleteFeature(id);
    var newFeatures = featureCollection.features.map(function (f) {
      f.properties = _objectSpread({}, actualFeature.properties);
      _this.addFeature(_this.newFeature(f));
      return f;
    });
    setTimeout(function () {
      _this.map.fire('draw.create', {
        features: newFeatures
      });
    }, 10);
    this.exitMode();
  },
  toDisplayFeatures: function toDisplayFeatures(state, geojson, display) {
    return display(geojson);
  },
  onMouseMove: function onMouseMove(state, e) {
    var features = this.featuresAt(e);
    this.map.getCanvas().style.cursor = features.length ? "crosshair" : "inherit";
  },
  onKeyUp: function onKeyUp(state, e) {
    if (e.keyCode === 27) return this.exitMode();
  },
  exitMode: function exitMode(state, e) {
    this.map.getCanvas().style.cursor = "inherit";
    return this.changeMode('simple_select');
  }
};
var _default = exports["default"] = CutLineMode;