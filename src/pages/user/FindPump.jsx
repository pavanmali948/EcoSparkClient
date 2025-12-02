import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Search, MapPin, Fuel, Navigation, ArrowLeft } from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

import iconUrl from 'leaflet/dist/images/marker-icon.png'
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png'
import shadowUrl from 'leaflet/dist/images/marker-shadow.png'

L.Icon.Default.mergeOptions({
  iconRetinaUrl,
  iconUrl,
  shadowUrl,
});

// Custom pump icon (SVG data URL) — sky-blue pump glyph
const pumpSvg = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' width='36' height='36'><rect x='2' y='3' width='12' height='14' rx='2' fill='%230ea5e9'/><path d='M16 7h2a1 1 0 0 1 1 1v6a2 2 0 0 1-2 2h-1' stroke='%23ffffff' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' fill='none'/><path d='M6 7v10' stroke='%23ffffff' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/></svg>";
const pumpIcon = new L.Icon({
  iconUrl: `data:image/svg+xml;utf8,${pumpSvg}`,
  iconSize: [36, 36],
  iconAnchor: [18, 36],
  popupAnchor: [0, -36],
  className: 'pump-marker-icon'
});

const mockPumps = [
  {
    id: 1,
    name: "Shell CNG Station",
    location: "Sector 18, Noida",
    status: "open",
    rating: 4.5,
    // approximate coords
    lat: 28.5743,
    lng: 77.5033,
  },
  {
    id: 2,
    name: "BP CNG Station",
    location: "Connaught Place, Delhi",
    status: "open",
    rating: 4.2,
    lat: 28.6304,
    lng: 77.2167,
  },
  {
    id: 3,
    name: "Indian Oil CNG",
    location: "Dwarka Sector 10, Delhi",
    status: "closed",
    rating: 4.0,
    lat: 28.5849,
    lng: 77.0229,
  },
  {
    id: 4,
    name: "HP CNG Station",
    location: "Rohini Sector 7, Delhi",
    status: "open",
    rating: 4.7,
    lat: 28.7203,
    lng: 77.1045,
  },
  {
    id: 5,
    name: "Adani CNG Pump",
    location: "Saket, Delhi",
    status: "open",
    rating: 4.3,
    lat: 28.5245,
    lng: 77.2100,
  },
];

export default function FindPump() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPumps = mockPumps.filter(
    (pump) =>
      pump.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pump.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // --- Location & GPS ---
  const [userLocation, setUserLocation] = useState(null);
  const [gpsError, setGpsError] = useState('');
  const [selectedRadius, setSelectedRadius] = useState(25); // km

  // Haversine distance in kilometers
  const haversineKm = (lat1, lon1, lat2, lon2) => {
    const toRad = (v) => (v * Math.PI) / 180;
    const R = 6371; // km
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const handleUseGPS = () => {
    setGpsError('');
    if (!navigator.geolocation) {
      setGpsError('Geolocation is not supported by your browser');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        const loc = { lat, lng };
        setUserLocation(loc);
        // persist
        try { localStorage.setItem('userLocation', JSON.stringify(loc)); } catch (e) {}
      },
      (err) => {
        setGpsError('Unable to get location. Check permissions.');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleReset = () => {
    setUserLocation(null)
    setSearchQuery('')
    setSelectedRadius(25)
    setGpsError('')
    try {
      localStorage.removeItem('userLocation')
      localStorage.removeItem('pumpSearchRadius')
    } catch (e) {}
  }

  // load persisted location & radius on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('userLocation')
      if (stored) {
        const parsed = JSON.parse(stored)
        if (parsed && parsed.lat && parsed.lng) setUserLocation(parsed)
      }
      const storedRadius = localStorage.getItem('pumpSearchRadius')
      if (storedRadius) setSelectedRadius(Number(storedRadius))
    } catch (e) {
      // ignore
    }
  }, [])

  // Compute visible pumps based on search and radius
  const visiblePumps = (() => {
    let candidates = mockPumps.slice()

    if (searchQuery && searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase()
      candidates = candidates.filter(
        (pump) => pump.name.toLowerCase().includes(q) || pump.location.toLowerCase().includes(q)
      )
    }

    if (userLocation) {
      const withDist = candidates.map((p) => ({
        ...p,
        distanceKm: haversineKm(userLocation.lat, userLocation.lng, p.lat, p.lng),
      }))
      return withDist
        .filter((p) => p.distanceKm <= selectedRadius)
        .sort((a, b) => a.distanceKm - b.distanceKm)
    }

    return candidates
  })()

  return (
    <div className="min-h-screen bg-blue-50">
      {/* Header */}
      <div className="bg-white shadow-md">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate("/user")}
              className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              aria-label="Back"
            >
              <ArrowLeft className="w-5 h-5 text-gray-700" />
            </button>
            <div>
              <h1 className="text-2xl font-semibold">Find CNG Pump</h1>
              <p className="text-sm text-gray-600">Search for nearby CNG stations</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Search Bar (shorter) + GPS button + Radius selector */}
        <div className="rounded-2xl shadow-sm bg-white mb-6">
          <div className="p-3 flex items-center gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search by name or location"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 h-10 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-sky-200"
              />
            </div>

            <div className="flex items-center gap-2">
              {/* Curvy (pill) radius selector */}
              <select
                value={selectedRadius}
                onChange={(e) => { setSelectedRadius(Number(e.target.value)); try { localStorage.setItem('pumpSearchRadius', String(e.target.value)); } catch(e) {} }}
                className="h-10 rounded-full border border-gray-200 px-4 bg-white text-sm"
                title="Search radius"
              >
                <option value={5}>5 km</option>
                <option value={10}>10 km</option>
                <option value={25}>25 km</option>
                <option value={50}>50 km</option>
              </select>

              <button
                onClick={handleUseGPS}
                title="Use my location"
                className="inline-flex items-center gap-2 px-3 py-2 bg-sky-500 text-white rounded-full hover:bg-sky-600 transition-colors"
              >
                <MapPin className="w-4 h-4" />
                Nearby
              </button>

              <button
                onClick={handleReset}
                title="Reset search"
                className="inline-flex items-center gap-2 px-3 py-2 bg-white text-sky-600 border border-gray-200 rounded-full hover:bg-sky-50 transition-colors"
              >
                Reset
              </button>
            </div>
          </div>
          {gpsError && <div className="px-4 pb-3 text-sm text-red-600">{gpsError}</div>}
          {userLocation && (
            <div className="px-4 pb-3 text-sm text-gray-600">
              Showing pumps near: {userLocation.lat.toFixed(4)}, {userLocation.lng.toFixed(4)} (within {selectedRadius} km)
            </div>
          )}
        </div>

        {/* Map Preview (Leaflet) */}
        <div className="rounded-2xl shadow-lg bg-white mb-6 overflow-hidden">
          <div className="h-64">
            <MapContainer
              center={userLocation ? [userLocation.lat, userLocation.lng] : [28.6139, 77.2090]}
              zoom={userLocation ? 12 : 10}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                attribution='&copy; OpenStreetMap contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {visiblePumps.map((p) => (
                <Marker key={p.id} position={[p.lat, p.lng]}>
                  <Popup>
                    <div className="text-sm">
                      <div className="font-medium">{p.name}</div>
                      <div className="text-gray-600 text-xs">{p.location}</div>
                      <div className="mt-1">{p.distanceKm ? `${p.distanceKm.toFixed(1)} km away` : ''}</div>
                    </div>
                  </Popup>
                </Marker>
              ))}

              {userLocation && (
                <>
                  <Marker position={[userLocation.lat, userLocation.lng]}>
                    <Popup>You are here</Popup>
                  </Marker>
                  <Circle center={[userLocation.lat, userLocation.lng]} radius={selectedRadius * 1000} pathOptions={{ color: '#0ea5e9', fillOpacity: 0.06 }} />
                </>
              )}
            </MapContainer>
          </div>
        </div>

        {/* Pump List */}
        <div className="space-y-4">
          <h2 className="text-xl mb-4">Available Pumps ({visiblePumps.length})</h2>

          {visiblePumps.map((pump) => (
            <div
              key={pump.id}
              className="rounded-lg shadow-sm bg-white p-4 flex items-start justify-between hover:shadow-md transition-shadow"
            >
              <div className="flex items-start space-x-4 flex-1">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    pump.status === "open" ? "bg-sky-500" : "bg-gray-300"
                  }`}
                >
                  <Fuel className="w-5 h-5 text-white" />
                </div>

                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="text-lg font-medium">{pump.name}</h3>

                    <span
                      className={`text-sm px-2 py-1 rounded-full ${
                        pump.status === "open" ? "bg-sky-500 text-white" : "bg-gray-500 text-white"
                      }`}
                    >
                      {pump.status === "open" ? "Open" : "Closed"}
                    </span>
                  </div>

                  <div className="flex items-center text-sm text-gray-600 mb-2">
                    <MapPin className="w-4 h-4 mr-1" />
                    {pump.location}
                  </div>

                  <div className="flex items-center space-x-4 text-sm">
                    <div className="flex items-center text-gray-600">
                      <Navigation className="w-4 h-4 mr-1" />
                      {pump.distanceKm ? `${pump.distanceKm.toFixed(1)} km` : '—'}
                    </div>
                    <div className="text-yellow-500">★ {pump.rating}</div>
                  </div>
                </div>
              </div>

              <div className="ml-4">
                <button
                  onClick={() => navigate(`/user/slots/${pump.id}`)}
                  disabled={pump.status === "closed"}
                  className={`px-3 py-2 rounded-md text-white font-medium transition-colors ${
                    pump.status === "open" ? "bg-sky-500 hover:bg-sky-600" : "bg-gray-300 cursor-not-allowed"
                  }`}
                >
                  View Slots
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
