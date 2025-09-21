
import React, { useState, useEffect } from 'react';
import type { Place } from '../types';

const LocationMarkerIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
  </svg>
);

const PhoneIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
  </svg>
);

// Telemedicine platforms in India - static and reliable links.
const telemedicinePlatforms = [
    { name: "Practo", url: "https://www.practo.com/counselling-psychology" },
    { name: "Apollo 24/7", url: "https://www.apollo247.com/specialties/psychiatry" },
    { name: "Mind.fit by Cure.fit", url: "https://www.cure.fit/mind/" },
    { name: "YourDOST", url: "https://yourdost.com/" }
];

const FindHelp: React.FC<{ onReset: () => void }> = ({ onReset }) => {
  const [coords, setCoords] = useState<GeolocationCoordinates | null>(null);
  const [hospitals, setHospitals] = useState<Place[]>([]);
  const [therapists, setTherapists] = useState<Place[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!coords) return;

    // Check if the Google Maps script has loaded.
    if (!(window as any).google || !(window as any).google.maps || !(window as any).google.maps.places) {
      setError("Could not load Google Maps service. Please ensure you have a valid API key and internet connection.");
      setIsLoading(false);
      return;
    }

    const userLocation = new (window as any).google.maps.LatLng(coords.latitude, coords.longitude);
    const mapAttributionsElement = document.getElementById('map-attributions');

    if (!mapAttributionsElement) {
      setError("Internal error: Map attribution element not found.");
      setIsLoading(false);
      return;
    }

    const service = new (window as any).google.maps.places.PlacesService(mapAttributionsElement);

    const searchRequests = [
      // Request for nearby hospitals
      new Promise<Place[]>((resolve, reject) => {
        service.nearbySearch({ location: userLocation, radius: 10000, type: 'hospital' }, (results: Place[], status: string) => {
          if (status === (window as any).google.maps.places.PlacesServiceStatus.OK) {
            resolve(results);
          } else {
            console.error("Hospital search failed with status:", status);
            resolve([]); // Resolve with empty array to not block other results
          }
        });
      }),
      // Request for nearby mental health services using keywords
      new Promise<Place[]>((resolve, reject) => {
        service.nearbySearch({ location: userLocation, radius: 10000, keyword: 'therapist OR psychologist OR mental health clinic' }, (results: Place[], status: string) => {
          if (status === (window as any).google.maps.places.PlacesServiceStatus.OK) {
            resolve(results);
          } else {
            console.error("Therapist search failed with status:", status);
            resolve([]);
          }
        });
      })
    ];

    Promise.all(searchRequests)
      .then(([hospitalResults, therapistResults]) => {
        setHospitals(hospitalResults);
        setTherapists(therapistResults);
      })
      .catch((err) => {
        console.error("Error fetching places:", err);
        setError("An error occurred while searching for help near you.");
      })
      .finally(() => {
        setIsLoading(false);
      });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [coords]);

  const handleFindHelp = () => {
    setIsLoading(true);
    setError(null);
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      setIsLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords(position.coords);
      },
      () => {
        setError("Permission to access location was denied. Please enable it in your browser settings to find local help.");
        setIsLoading(false);
      }
    );
  };

  return (
    <div className="container mx-auto max-w-4xl p-4 sm:p-6 md:p-8">
      <div className="bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Find Professional Help</h1>
        <p className="text-slate-600 mb-6">
          Taking a step towards getting help is a sign of strength. Here are some resources that can support you.
        </p>
        
        {!coords && (
          <div className="text-center p-6 border-2 border-dashed border-slate-300 rounded-lg">
            <LocationMarkerIcon className="w-12 h-12 mx-auto text-slate-400 mb-4" />
            <h2 className="text-xl font-semibold mb-2">Discover support services near you</h2>
            <p className="text-slate-500 mb-6">Allow location access to find hospitals and clinics in your area.</p>
            <button
              onClick={handleFindHelp}
              disabled={isLoading}
              className="bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 disabled:bg-slate-400 transition-colors"
            >
              {isLoading ? 'Getting Location...' : 'Find Help Near Me'}
            </button>
          </div>
        )}
        
        {error && <div className="mt-4 p-4 bg-red-100 text-red-700 border border-red-300 rounded-lg">{error}</div>}
        
        {isLoading && !error && <div className="mt-6 text-center text-slate-500">Searching for resources...</div>}

        {coords && !isLoading && (
          <div className="mt-8 space-y-8">
            <ResourceSection title="Nearby Hospitals" places={hospitals} />
            <ResourceSection title="Nearby Therapists & Clinics" places={therapists} />
            <OnlineSupportSection />
          </div>
        )}
      </div>
      <button onClick={onReset} className="mt-8 text-sm text-slate-500 hover:text-slate-800 hover:underline">
        &larr; Back to start
      </button>
      <div id="map-attributions" style={{ display: 'none' }}></div>
    </div>
  );
};

const ResourceSection: React.FC<{ title: string; places: Place[] }> = ({ title, places }) => (
  <section>
    <h2 className="text-2xl font-bold text-slate-700 border-b-2 border-slate-200 pb-2 mb-4">{title}</h2>
    {places.length > 0 ? (
      <ul className="space-y-4">
        {places.map((place) => (
          <li key={place.place_id} className="bg-slate-50 p-4 rounded-lg border border-slate-200">
            <h3 className="font-semibold text-lg text-slate-800">{place.name}</h3>
            {place.vicinity && <p className="text-slate-600">{place.vicinity}</p>}
            {place.formatted_phone_number && (
              <a href={`tel:${place.formatted_phone_number}`} className="flex items-center gap-2 mt-2 text-blue-600 hover:underline">
                <PhoneIcon className="w-4 h-4" />
                <span>{place.formatted_phone_number}</span>
              </a>
            )}
          </li>
        ))}
      </ul>
    ) : (
      <p className="text-slate-500">No results found in a 10km radius. You can also explore online support options below.</p>
    )}
  </section>
);

const OnlineSupportSection: React.FC = () => (
  <section>
    <h2 className="text-2xl font-bold text-slate-700 border-b-2 border-slate-200 pb-2 mb-4">Online Support Platforms (India)</h2>
    <p className="text-slate-600 mb-4">These platforms offer online counseling and therapy services from certified professionals.</p>
    <ul className="space-y-2">
      {telemedicinePlatforms.map(platform => (
        <li key={platform.name}>
          <a 
            href={platform.url} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-blue-600 hover:text-blue-800 hover:underline font-medium"
          >
            {platform.name} &rarr;
          </a>
        </li>
      ))}
    </ul>
  </section>
);


export default FindHelp;
