'use client';

import { GoogleMap, useJsApiLoader, MarkerF } from '@react-google-maps/api';
import { useMemo } from 'react';
import { Skeleton } from './ui/skeleton';

const containerStyle = {
  width: '100%',
  height: '100%',
};

interface MapComponentProps {
    center?: { lat: number; lng: number };
    truckPosition?: { lat: number; lng: number };
}

export function MapComponent({ center: initialCenter, truckPosition: initialTruckPosition }: MapComponentProps) {
  const { isLoaded, loadError } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ''
  });

  const center = useMemo(() => initialCenter || ({
    lat: 40.7128, // Default to New York City
    lng: -74.0060
  }), [initialCenter]);

  const truckPosition = useMemo(() => initialTruckPosition || ({
    lat: 40.715,
    lng: -74.002
  }), [initialTruckPosition]);
  
  const mapOptions = useMemo(()=> ({
    disableDefaultUI: true,
    clickableIcons: false,
    scrollwheel: true, // Allow scrolling to zoom
    styles: [
      {
        "featureType": "all",
        "elementType": "labels.text.fill",
        "stylers": [
          { "color": "#7c93a3" },
          { "lightness": "-10" }
        ]
      },
      {
        "featureType": "administrative.country",
        "elementType": "geometry",
        "stylers": [
          { "visibility": "on" }
        ]
      },
      {
        "featureType": "administrative.country",
        "elementType": "geometry.stroke",
        "stylers": [
          { "color": "#a0a4a5" }
        ]
      },
      {
        "featureType": "administrative.province",
        "elementType": "geometry.stroke",
        "stylers": [
          { "color": "#62838e" }
        ]
      },
      {
        "featureType": "landscape",
        "elementType": "geometry.fill",
        "stylers": [
          { "color": "#dde3e3" }
        ]
      },
      {
        "featureType": "landscape.man_made",
        "elementType": "geometry.stroke",
        "stylers": [
          { "color": "#3f4a51" },
          { "weight": "0.30" }
        ]
      },
      {
        "featureType": "poi",
        "elementType": "all",
        "stylers": [
          { "visibility": "simplified" }
        ]
      },
      {
        "featureType": "poi.attraction",
        "elementType": "all",
        "stylers": [
          { "visibility": "on" }
        ]
      },
      {
        "featureType": "poi.business",
        "elementType": "all",
        "stylers": [
          { "visibility": "off" }
        ]
      },
      {
        "featureType": "poi.government",
        "elementType": "all",
        "stylers": [
          { "visibility": "off" }
        ]
      },
      {
        "featureType": "poi.park",
        "elementType": "all",
        "stylers": [
          { "visibility": "on" }
        ]
      },
      {
        "featureType": "poi.school",
        "elementType": "all",
        "stylers": [
          { "visibility": "off" }
        ]
      },
      {
        "featureType": "road",
        "elementType": "geometry.fill",
        "stylers": [
          { "color": "#ffffff" }
        ]
      },
      {
        "featureType": "road",
        "elementType": "geometry.stroke",
        "stylers": [
          { "color": "#fafafa" },
          { "lightness": "25" }
        ]
      },
      {
        "featureType": "road.highway",
        "elementType": "geometry",
        "stylers": [
          { "color": "#ffffff" },
          { "saturation": "-100" }
        ]
      },
      {
        "featureType": "road.highway",
        "elementType": "geometry.stroke",
        "stylers": [
          { "color": "#b1bcbc" }
        ]
      },
      {
        "featureType": "road.arterial",
        "elementType": "geometry",
        "stylers": [
          { "color": "#ffffff" }
        ]
      },
      {
        "featureType": "road.local",
        "elementType": "geometry",
        "stylers": [
          { "color": "#ffffff" }
        ]
      },
      {
        "featureType": "transit",
        "elementType": "all",
        "stylers": [
          { "visibility": "simplified" }
        ]
      },
      {
        "featureType": "transit.line",
        "elementType": "all",
        "stylers": [
          { "visibility": "off" }
        ]
      },
      {
        "featureType": "transit.station.airport",
        "elementType": "all",
        "stylers": [
          { "visibility": "on" }
        ]
      },
      {
        "featureType": "water",
        "elementType": "all",
        "stylers": [
          { "color": "#a2daf2" }
        ]
      }
    ]
  }), []);


  if (loadError) {
    return <div className="h-full w-full flex items-center justify-center bg-destructive/10 text-destructive font-medium">Error loading map. Please check the API key.</div>;
  }

  return isLoaded ? (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center}
      zoom={14}
      options={mapOptions}
    >
      <MarkerF
        position={truckPosition}
        icon={{
            path: 'M20.5,12.5c0-0.2-0.2-0.5-0.5-0.5h-2V9.5c0-0.2-0.2-0.5-0.5-0.5H16V7.5c0-0.2-0.2-0.5-0.5-0.5h-11C4.2,7,4,7.2,4,7.5V17 c0,0.2,0.2,0.5,0.5,0.5h1.1c-0.1,0.3-0.1,0.6,0,0.8c0.3,0.6,0.9,1,1.5,1s1.2-0.4,1.5-1c0.1-0.2,0.1-0.5,0-0.8h5.9 c-0.1,0.3-0.1,0.6,0,0.8c0.3,0.6,0.9,1,1.5,1s1.2-0.4,1.5-1c0.1-0.2,0.1-0.5,0-0.8H20c0.2,0,0.5-0.2,0.5-0.5v-4H20.5z M6.5,17.2 c-0.4,0-0.8-0.4-0.8-0.8s0.4-0.8,0.8-0.8S7.2,16,7.2,16.5S7,17.2,6.5,17.2z M16.5,17.2c-0.4,0-0.8-0.4-0.8-0.8s0.4-0.8,0.8-0.8 s0.8,0.4,0.8,0.8S17,17.2,16.5,17.2z M17,12h-5.5V8h4.5V12z',
            fillColor: 'hsl(var(--primary))',
            fillOpacity: 1.0,
            strokeWeight: 0,
            scale: 1.5,
            anchor: new google.maps.Point(12, 12),
        }}
      />
    </GoogleMap>
  ) : <Skeleton className="h-full w-full" />;
}
