/**
 * Pledge360 Geographical Hierarchy Data & Utilities
 * State -> District -> City -> Taluk (Cascading hierarchy)
 * Area is handled as a free-text manual input field.
 */

export const DEFAULT_GEO_LOCATIONS = {
  states: [
    { id: 'TN', name: 'Tamil Nadu', code: 'TN' },
    { id: 'KA', name: 'Karnataka', code: 'KA' },
    { id: 'KL', name: 'Kerala', code: 'KL' },
    { id: 'AP', name: 'Andhra Pradesh', code: 'AP' },
    { id: 'TS', name: 'Telangana', code: 'TS' }
  ],
  districts: [
    // Tamil Nadu Districts
    { id: 'TN-CHN', state_id: 'TN', state_name: 'Tamil Nadu', name: 'Chennai' },
    { id: 'TN-CGL', state_id: 'TN', state_name: 'Tamil Nadu', name: 'Chengalpattu' },
    { id: 'TN-KCH', state_id: 'TN', state_name: 'Tamil Nadu', name: 'Kanchipuram' },
    { id: 'TN-CBE', state_id: 'TN', state_name: 'Tamil Nadu', name: 'Coimbatore' },
    { id: 'TN-MDU', state_id: 'TN', state_name: 'Tamil Nadu', name: 'Madurai' },
    { id: 'TN-SLM', state_id: 'TN', state_name: 'Tamil Nadu', name: 'Salem' },
    { id: 'TN-TRY', state_id: 'TN', state_name: 'Tamil Nadu', name: 'Tiruchirappalli' },
    { id: 'TN-TVR', state_id: 'TN', state_name: 'Tamil Nadu', name: 'Tiruvallur' },
    { id: 'TN-VLR', state_id: 'TN', state_name: 'Tamil Nadu', name: 'Vellore' },
    { id: 'TN-TNJ', state_id: 'TN', state_name: 'Tamil Nadu', name: 'Thanjavur' },
    { id: 'TN-TVU', state_id: 'TN', state_name: 'Tamil Nadu', name: 'Tiruvarur' },
    // Other States
    { id: 'KA-BLR', state_id: 'KA', state_name: 'Karnataka', name: 'Bengaluru Urban' },
    { id: 'KL-EKM', state_id: 'KL', state_name: 'Kerala', name: 'Ernakulam' },
    { id: 'AP-VSP', state_id: 'AP', state_name: 'Andhra Pradesh', name: 'Visakhapatnam' },
    { id: 'TS-HYD', state_id: 'TS', state_name: 'Telangana', name: 'Hyderabad' }
  ],
  cities: [
    // Tamil Nadu Cities
    { id: 'CITY-CHN', district_id: 'TN-CHN', state_id: 'TN', name: 'Chennai' },
    { id: 'CITY-TBM', district_id: 'TN-CGL', state_id: 'TN', name: 'Tambaram' },
    { id: 'CITY-CGL', district_id: 'TN-CGL', state_id: 'TN', name: 'Chengalpattu' },
    { id: 'CITY-KCH', district_id: 'TN-KCH', state_id: 'TN', name: 'Kanchipuram' },
    { id: 'CITY-CBE', district_id: 'TN-CBE', state_id: 'TN', name: 'Coimbatore' },
    { id: 'CITY-MDU', district_id: 'TN-MDU', state_id: 'TN', name: 'Madurai' },
    { id: 'CITY-SLM', district_id: 'TN-SLM', state_id: 'TN', name: 'Salem' },
    { id: 'CITY-TRY', district_id: 'TN-TRY', state_id: 'TN', name: 'Trichy' },
    { id: 'CITY-TVU', district_id: 'TN-TVU', state_id: 'TN', name: 'Tiruvarur' },
    // Other Cities
    { id: 'CITY-BLR', district_id: 'KA-BLR', state_id: 'KA', name: 'Bengaluru' },
    { id: 'CITY-KOC', district_id: 'KL-EKM', state_id: 'KL', name: 'Kochi' },
    { id: 'CITY-VSP', district_id: 'AP-VSP', state_id: 'AP', name: 'Visakhapatnam' },
    { id: 'CITY-HYD', district_id: 'TS-HYD', state_id: 'TS', name: 'Hyderabad' }
  ],
  taluks: [
    // Chennai Taluks
    { id: 'TLK-MAM', city_id: 'CITY-CHN', district_id: 'TN-CHN', state_id: 'TN', name: 'Mambalam' },
    { id: 'TLK-GDY', city_id: 'CITY-CHN', district_id: 'TN-CHN', state_id: 'TN', name: 'Guindy' },
    { id: 'TLK-MYL', city_id: 'CITY-CHN', district_id: 'TN-CHN', state_id: 'TN', name: 'Mylapore' },
    { id: 'TLK-EGM', city_id: 'CITY-CHN', district_id: 'TN-CHN', state_id: 'TN', name: 'Egmore' },
    { id: 'TLK-VEL', city_id: 'CITY-CHN', district_id: 'TN-CHN', state_id: 'TN', name: 'Velachery' },
    { id: 'TLK-AMN', city_id: 'CITY-CHN', district_id: 'TN-CHN', state_id: 'TN', name: 'Aminjikarai' },
    { id: 'TLK-PBR', city_id: 'CITY-CHN', district_id: 'TN-CHN', state_id: 'TN', name: 'Perambur' },
    { id: 'TLK-TND', city_id: 'CITY-CHN', district_id: 'TN-CHN', state_id: 'TN', name: 'Tondiarpet' },
    // Chengalpattu / Tambaram Taluks
    { id: 'TLK-TBM', city_id: 'CITY-TBM', district_id: 'TN-CGL', state_id: 'TN', name: 'Tambaram' },
    { id: 'TLK-PLV', city_id: 'CITY-TBM', district_id: 'TN-CGL', state_id: 'TN', name: 'Pallavaram' },
    { id: 'TLK-VND', city_id: 'CITY-TBM', district_id: 'TN-CGL', state_id: 'TN', name: 'Vandalur' },
    { id: 'TLK-CGL', city_id: 'CITY-CGL', district_id: 'TN-CGL', state_id: 'TN', name: 'Chengalpattu' },
    { id: 'TLK-THP', city_id: 'CITY-CGL', district_id: 'TN-CGL', state_id: 'TN', name: 'Thiruporur' },
    // Kanchipuram Taluks
    { id: 'TLK-KCH', city_id: 'CITY-KCH', district_id: 'TN-KCH', state_id: 'TN', name: 'Kanchipuram' },
    { id: 'TLK-WAL', city_id: 'CITY-KCH', district_id: 'TN-KCH', state_id: 'TN', name: 'Walajabad' },
    // Coimbatore Taluks
    { id: 'TLK-CBN', city_id: 'CITY-CBE', district_id: 'TN-CBE', state_id: 'TN', name: 'Coimbatore North' },
    { id: 'TLK-CBS', city_id: 'CITY-CBE', district_id: 'TN-CBE', state_id: 'TN', name: 'Coimbatore South' },
    { id: 'TLK-POL', city_id: 'CITY-CBE', district_id: 'TN-CBE', state_id: 'TN', name: 'Pollachi' },
    // Madurai Taluks
    { id: 'TLK-MDN', city_id: 'CITY-MDU', district_id: 'TN-MDU', state_id: 'TN', name: 'Madurai North' },
    { id: 'TLK-MDS', city_id: 'CITY-MDU', district_id: 'TN-MDU', state_id: 'TN', name: 'Madurai South' },
    // Salem Taluks
    { id: 'TLK-SLM', city_id: 'CITY-SLM', district_id: 'TN-SLM', state_id: 'TN', name: 'Salem' },
    { id: 'TLK-ATT', city_id: 'CITY-SLM', district_id: 'TN-SLM', state_id: 'TN', name: 'Attur' },
    // Trichy Taluks
    { id: 'TLK-TRE', city_id: 'CITY-TRY', district_id: 'TN-TRY', state_id: 'TN', name: 'Trichy East' },
    { id: 'TLK-TRW', city_id: 'CITY-TRY', district_id: 'TN-TRY', state_id: 'TN', name: 'Trichy West' },
    { id: 'TLK-TVU', city_id: 'CITY-TVU', district_id: 'TN-TVU', state_id: 'TN', name: 'Tiruvarur' },
    { id: 'TLK-SRG', city_id: 'CITY-TRY', district_id: 'TN-TRY', state_id: 'TN', name: 'Srirangam' },
    // Other Taluks
    { id: 'TLK-BLS', city_id: 'CITY-BLR', district_id: 'KA-BLR', state_id: 'KA', name: 'Bengaluru South' },
    { id: 'TLK-KOC', city_id: 'CITY-KOC', district_id: 'KL-EKM', state_id: 'KL', name: 'Kochi' },
    { id: 'TLK-VSP', city_id: 'CITY-VSP', district_id: 'AP-VSP', state_id: 'AP', name: 'Visakhapatnam Urban' },
    { id: 'TLK-HYD', city_id: 'CITY-HYD', district_id: 'TS-HYD', state_id: 'TS', name: 'Secunderabad' }
  ]
};

let cachedGeoLocations = { ...DEFAULT_GEO_LOCATIONS };

function includeTiruvarur(items, defaults, id) {
  const list = Array.isArray(items) && items.length > 0 ? items : defaults;
  const location = defaults.find((item) => item.id === id);
  return location && !list.some((item) => item.id === id) ? [...list, location] : list;
}

export function setCachedGeoLocations(data) {
  if (data && typeof data === 'object') {
    cachedGeoLocations = {
      states: Array.isArray(data.states) && data.states.length > 0 ? data.states : DEFAULT_GEO_LOCATIONS.states,
      districts: includeTiruvarur(data.districts, DEFAULT_GEO_LOCATIONS.districts, 'TN-TVU'),
      cities: includeTiruvarur(data.cities, DEFAULT_GEO_LOCATIONS.cities, 'CITY-TVU'),
      taluks: includeTiruvarur(data.taluks, DEFAULT_GEO_LOCATIONS.taluks, 'TLK-TVU')
    };
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('pledge360-geo-updated'));
    }
  }
}

export function getGeoStates() {
  return cachedGeoLocations.states;
}

function matchesState(item, targetState, rawQuery) {
  const q = rawQuery.trim().toLowerCase();
  const sId = item.state_id?.toLowerCase();
  const sName = item.state_name?.toLowerCase();
  if (targetState) {
    if (targetState.id && sId === targetState.id.toLowerCase()) return true;
    if (targetState.code && sId === targetState.code.toLowerCase()) return true;
    if (targetState.name && (sName === targetState.name.toLowerCase() || sId === targetState.name.toLowerCase())) return true;
  }
  return sId === q || sName === q;
}

export function getGeoDistricts(stateNameOrId) {
  if (!stateNameOrId) return cachedGeoLocations.districts;
  const q = stateNameOrId.trim().toLowerCase();
  const targetState = cachedGeoLocations.states.find(
    (s) => s.id?.toLowerCase() === q || s.code?.toLowerCase() === q || s.name?.toLowerCase() === q
  );
  return cachedGeoLocations.districts.filter((d) => matchesState(d, targetState, q));
}

export function getGeoCities(districtNameOrId, stateNameOrId) {
  let stateList = cachedGeoLocations.cities;
  if (stateNameOrId) {
    const sq = stateNameOrId.trim().toLowerCase();
    const targetState = cachedGeoLocations.states.find(
      (s) => s.id?.toLowerCase() === sq || s.code?.toLowerCase() === sq || s.name?.toLowerCase() === sq
    );
    stateList = stateList.filter((c) => matchesState(c, targetState, sq));
  }
  if (districtNameOrId) {
    const dq = districtNameOrId.trim().toLowerCase();
    const targetDistrict = cachedGeoLocations.districts.find(
      (d) => d.id?.toLowerCase() === dq || d.name?.toLowerCase() === dq
    );
    const matched = targetDistrict
      ? stateList.filter((c) => c.district_id?.toLowerCase() === targetDistrict.id.toLowerCase())
      : stateList.filter((c) => c.district_id?.toLowerCase().includes(dq));
    if (matched.length > 0) return matched;
  }
  return stateList;
}

export function getGeoTaluks(cityNameOrId, districtNameOrId) {
  let list = cachedGeoLocations.taluks;
  let targetDistrict = null;
  if (districtNameOrId) {
    const dq = districtNameOrId.trim().toLowerCase();
    targetDistrict = cachedGeoLocations.districts.find(
      (d) => d.id?.toLowerCase() === dq || d.name?.toLowerCase() === dq
    );
    if (targetDistrict) {
      const byDistrict = list.filter((t) => t.district_id?.toLowerCase() === targetDistrict.id.toLowerCase());
      if (byDistrict.length > 0) {
        list = byDistrict;
      } else if (!cityNameOrId) {
        return [];
      }
    }
  }
  if (cityNameOrId) {
    const cq = cityNameOrId.trim().toLowerCase();
    const cityPool = targetDistrict
      ? cachedGeoLocations.cities.filter((c) => c.district_id?.toLowerCase() === targetDistrict.id.toLowerCase())
      : cachedGeoLocations.cities;
    const targetCity =
      cityPool.find((c) => c.id?.toLowerCase() === cq || c.name?.toLowerCase() === cq) ||
      cachedGeoLocations.cities.find((c) => c.id?.toLowerCase() === cq || c.name?.toLowerCase() === cq);
    if (targetCity) {
      const byCity = list.filter((t) => t.city_id?.toLowerCase() === targetCity.id.toLowerCase());
      if (byCity.length > 0) return byCity;
    } else {
      const byName = list.filter((t) => t.name?.toLowerCase() === cq);
      if (byName.length > 0) return byName;
    }
  }
  if (targetDistrict) {
    const byDistrict = cachedGeoLocations.taluks.filter(
      (t) => t.district_id?.toLowerCase() === targetDistrict.id.toLowerCase()
    );
    return byDistrict;
  }
  return list;
}

export function formatFullAddress({ area = '', taluk = '', city = '', district = '', state = '', pincode = '' }) {
  const parts = [area, taluk, city, district, state].map((s) => (s || '').trim()).filter(Boolean);
  let addr = parts.join(', ');
  if (pincode && !addr.includes(pincode)) {
    addr = `${addr} - ${pincode}`;
  }
  return addr;
}
