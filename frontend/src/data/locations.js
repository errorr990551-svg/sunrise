// Every state and city page on the site. Routes, the Market Area page, state pages,
// the sitemap and redirects are all built from this list.
export const states = [
  {
    slug: 'tamil-nadu',
    name: 'Tamil Nadu',
    cities: [
      { slug: 'chennai', name: 'Chennai' },
      { slug: 'coimbatore', name: 'Coimbatore' },
      { slug: 'hosur', name: 'Hosur' },
      { slug: 'tiruppur', name: 'Tiruppur' },
      { slug: 'salem', name: 'Salem' },
      { slug: 'madurai', name: 'Madurai' },
      { slug: 'tiruchirappalli', name: 'Tiruchirappalli' },
      { slug: 'erode', name: 'Erode' },
      { slug: 'thoothukudi', name: 'Thoothukudi' },
      { slug: 'namakkal', name: 'Namakkal' }
    ]
  },
  {
    slug: 'maharashtra',
    name: 'Maharashtra',
    cities: [
      { slug: 'mumbai', name: 'Mumbai' },
      { slug: 'pune', name: 'Pune' },
      { slug: 'nashik', name: 'Nashik' },
      { slug: 'chhatrapati-sambhajinagar', name: 'Chhatrapati Sambhajinagar' },
      { slug: 'nagpur', name: 'Nagpur' },
      { slug: 'kolhapur', name: 'Kolhapur' },
      { slug: 'thane', name: 'Thane' },
      { slug: 'navi-mumbai', name: 'Navi Mumbai' },
      { slug: 'solapur', name: 'Solapur' },
      { slug: 'palghar', name: 'Palghar' }
    ]
  },
  {
    slug: 'karnataka',
    name: 'Karnataka',
    cities: [
      { slug: 'bengaluru', name: 'Bengaluru' },
      { slug: 'mysuru', name: 'Mysuru' },
      { slug: 'hubballi-dharwad', name: 'Hubballi–Dharwad' },
      { slug: 'belagavi', name: 'Belagavi' },
      { slug: 'mangaluru', name: 'Mangaluru' },
      { slug: 'tumakuru', name: 'Tumakuru' },
      { slug: 'ballari', name: 'Ballari' },
      { slug: 'davanagere', name: 'Davanagere' },
      { slug: 'kalaburagi', name: 'Kalaburagi' },
      { slug: 'kolar', name: 'Kolar' }
    ]
  },
  {
    slug: 'telangana',
    name: 'Telangana',
    cities: [
      { slug: 'hyderabad', name: 'Hyderabad' },
      { slug: 'medchal-jeedimetla', name: 'Medchal–Jeedimetla' },
      { slug: 'sangareddy-patancheru', name: 'Sangareddy–Patancheru' },
      { slug: 'shamshabad-shadnagar', name: 'Shamshabad–Shadnagar' },
      { slug: 'warangal', name: 'Warangal' },
      { slug: 'karimnagar', name: 'Karimnagar' },
      { slug: 'nizamabad', name: 'Nizamabad' },
      { slug: 'khammam-kothagudem', name: 'Khammam–Kothagudem' },
      { slug: 'nalgonda-suryapet', name: 'Nalgonda–Suryapet' },
      { slug: 'ramagundam-peddapalli', name: 'Ramagundam–Peddapalli' }
    ]
  },
  {
    slug: 'west-bengal',
    name: 'West Bengal',
    cities: [
      { slug: 'kolkata', name: 'Kolkata' },
      { slug: 'howrah', name: 'Howrah' },
      { slug: 'haldia', name: 'Haldia' },
      { slug: 'durgapur', name: 'Durgapur' },
      { slug: 'asansol-raniganj', name: 'Asansol–Raniganj' },
      { slug: 'kharagpur-midnapore', name: 'Kharagpur–Midnapore' },
      { slug: 'siliguri', name: 'Siliguri' },
      { slug: 'hooghly-serampore', name: 'Hooghly–Serampore' },
      { slug: 'bardhaman', name: 'Bardhaman' },
      { slug: 'barrackpore-kalyani', name: 'Barrackpore–Kalyani' }
    ]
  },
  {
    slug: 'madhya-pradesh',
    name: 'Madhya Pradesh',
    cities: [
      { slug: 'indore', name: 'Indore' },
      { slug: 'pithampur-dhar', name: 'Pithampur–Dhar' },
      { slug: 'bhopal-mandideep', name: 'Bhopal–Mandideep' },
      { slug: 'jabalpur', name: 'Jabalpur' },
      { slug: 'gwalior-malanpur', name: 'Gwalior–Malanpur' },
      { slug: 'dewas-ujjain', name: 'Dewas–Ujjain' },
      { slug: 'singrauli', name: 'Singrauli' },
      { slug: 'satna-katni', name: 'Satna–Katni' },
      { slug: 'ratlam-neemuch', name: 'Ratlam–Neemuch' },
      { slug: 'sagar-bina', name: 'Sagar–Bina' }
    ]
  },
  {
    slug: 'andhra-pradesh',
    name: 'Andhra Pradesh',
    cities: [
      { slug: 'visakhapatnam', name: 'Visakhapatnam' },
      { slug: 'anakapalle-parawada', name: 'Anakapalle–Parawada' },
      { slug: 'vijayawada', name: 'Vijayawada' },
      { slug: 'guntur', name: 'Guntur' },
      { slug: 'rajahmundry-kakinada', name: 'Rajahmundry–Kakinada' },
      { slug: 'nellore-krishnapatnam', name: 'Nellore–Krishnapatnam' },
      { slug: 'tirupati-sri-city', name: 'Tirupati–Sri City' },
      { slug: 'kurnool', name: 'Kurnool' },
      { slug: 'anantapur-hindupur', name: 'Anantapur–Hindupur' },
      { slug: 'eluru-bhimavaram', name: 'Eluru–Bhimavaram' }
    ]
  },
  {
    slug: 'odisha',
    name: 'Odisha',
    cities: [
      { slug: 'bhubaneswar', name: 'Bhubaneswar' },
      { slug: 'cuttack', name: 'Cuttack' },
      { slug: 'rourkela-sundargarh', name: 'Rourkela–Sundargarh' },
      { slug: 'jharsuguda-sambalpur', name: 'Jharsuguda–Sambalpur' },
      { slug: 'angul-talcher', name: 'Angul–Talcher' },
      { slug: 'paradip-jagatsinghpur', name: 'Paradip–Jagatsinghpur' },
      { slug: 'kalinganagar-jajpur', name: 'Kalinganagar–Jajpur' },
      { slug: 'keonjhar-joda-barbil', name: 'Keonjhar–Joda–Barbil' },
      { slug: 'balasore-bhadrak', name: 'Balasore–Bhadrak' },
      { slug: 'rayagada-koraput', name: 'Rayagada–Koraput' }
    ]
  }
];

export const getState = (slug) => states.find((state) => state.slug === slug) || null;
export const stateOfCity = (citySlug) => states.find((state) => state.cities.some((city) => city.slug === citySlug)) || null;
