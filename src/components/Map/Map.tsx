import { } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet.awesome-markers/dist/leaflet.awesome-markers.css";
import "leaflet.awesome-markers";

delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
    iconRetinaUrl:
        "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    iconUrl:
        "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    shadowUrl:
        "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const greenMarker = new L.DivIcon({
    className: "",
    html: `
    <div class="marker-wrapper">
        <img src="https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png" class="leaflet-marker-shadow leaflet-zoom-animated" alt="" style="z-index: -1;">
        <svg xmlns="http://www.w3.org/2000/svg" width="25" height="41" viewBox="0 0 25 41">
            <defs>
                <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="1.5" stdDeviation="1.5" flood-opacity="0.25"></feDropShadow>
                </filter>
            </defs>
            <g filter="url(#shadow)">
                <path d="M12.5 0.75
                    C6.25 0.75 1.25 5.75 1.25 12
                    C1.25 20.4 12.5 40 12.5 40
                    C12.5 40 23.75 20.4 23.75 12
                    C23.75 5.75 18.75 0.75 12.5 0.75Z" fill="#3BB77E" stroke="#239B67" stroke-width="1"></path>

                <circle cx="12.5" cy="12" r="4" fill="#ffffff"></circle>
            </g>
        </svg>
    </div>
  `,
    iconSize: [25, 41],
    iconAnchor: [19, 50],
    popupAnchor: [0, -45],
});

const locations = [
    {
        name: "Office",
        position: [41.8781, -87.6298],
        address: "205 North Michigan Avenue"
    },
    {
        name: "Studio",
        position: [41.8805, -87.6245],
        address: "202 North Michigan Avenue"
    },
    {
        name: "Shop",
        position: [41.8765, -87.6202],
        address: "209 North Michigan Avenue"
    }
];

const Map = () => {
    return (
        <>
            <MapContainer
                center={[41.8781, -87.6298]} // Chicago
                zoom={15}
                style={{
                    height: "450px",
                    width: "100%",
                    borderRadius: "15px",
                }}
            >
                <TileLayer
                    attribution='&copy; OpenStreetMap & CARTO'
                    url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                />

                {locations.map((location) => (
                    <Marker
                        key={location.name}
                        position={location.position as [number, number]}
                        icon={greenMarker}
                    >
                        <Popup>
                            <strong>{location.name}</strong>
                            <br />
                            {location.address}
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </>
    )
}

export default Map
