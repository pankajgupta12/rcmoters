/**
 * RCMotors — shared demo data.
 * Single source of truth for products, dealers and blog posts.
 * Every listing, detail, compare, dealer and blog view renders from this file.
 */
(function (global) {
  'use strict';

  const IMG = 'assets/images/products/';

  /** Spec rows shown on the compare page, in display order. */
  const SPEC_LABELS = {
    range: 'Range (per charge)',
    topSpeed: 'Top Speed',
    battery: 'Battery',
    motor: 'Motor',
    chargingTime: 'Charging Time',
    capacity: 'Seating / Load Capacity',
    weight: 'Kerb Weight',
    brakes: 'Brakes',
    suspension: 'Suspension',
    tyres: 'Tyres',
    license: 'Licence & Registration',
    warranty: 'Warranty'
  };

  const color = (productId, key, name, hex) => ({ key, name, hex, img: `${IMG}${productId}-${key}.svg` });

  const products = [
    {
      id: 'saarthi-plus',
      name: 'Saarthi Plus',
      category: 'e-rickshaw',
      type: 'Passenger',
      shape: 'rickshaw',
      badge: 'Best Seller',
      tagline: 'The 4+1 seater that earns more on every trip',
      price: 145000,
      rating: 4.8,
      reviews: 312,
      summary: 'ICAT-approved passenger e-rickshaw with a 51.2V lithium-ion pack, 120 km real-world range and a reinforced MS chassis built for Indian roads.',
      description: 'Saarthi Plus is our flagship passenger e-rickshaw, engineered for drivers who spend 10+ hours a day on the road. A 51.2V 105Ah LFP battery delivers a dependable 120 km per charge, while the 1.2 kW BLDC motor with smart controller handles flyovers and full passenger loads with ease. The cabin features cushioned seating, a full-length roof with rain curtains, LED lighting and a digital dashboard that shows battery health and trip data.',
      colors: [
        color('saarthi-plus', 'green', 'Emerald Green', '#0FA968'),
        color('saarthi-plus', 'blue', 'Royal Blue', '#1E5FD9'),
        color('saarthi-plus', 'yellow', 'Sunrise Yellow', '#F2B705')
      ],
      specs: {
        range: '110–120 km', topSpeed: '25 km/h', battery: '51.2V 105Ah Li-ion (LFP)', motor: '1200W BLDC',
        chargingTime: '4–5 hours', capacity: '4 passengers + driver', weight: '340 kg', brakes: 'Drum brakes (front & rear) + parking brake',
        suspension: 'Telescopic front, leaf spring rear', tyres: '3.75 x 12 tubeless', license: 'ICAT approved, RTO registrable', warranty: '3 years battery / 1 year vehicle'
      },
      features: ['Digital dashboard with battery state-of-charge', 'Full LED headlamp and indicators', 'Reverse gear with buzzer', 'USB mobile charging point', 'Waterproof rain curtains', 'Anti-theft key switch']
    },
    {
      id: 'saarthi-lite',
      name: 'Saarthi Lite',
      category: 'e-rickshaw',
      type: 'Passenger',
      shape: 'rickshaw',
      badge: 'Value Pick',
      tagline: 'Affordable entry into electric passenger transport',
      price: 115000,
      rating: 4.5,
      reviews: 198,
      summary: 'Budget-friendly 4+1 seater with a proven lead-acid battery pack, 85–90 km range and low maintenance costs for first-time owners.',
      description: 'Saarthi Lite brings the reliability of the Saarthi platform at an accessible price. It runs on a 48V 130Ah lead-acid battery set that is easy to service anywhere in India, paired with a 1000W BLDC motor tuned for efficiency. It is the ideal choice for new drivers, short city routes and fleet operators who want the lowest upfront cost.',
      colors: [
        color('saarthi-lite', 'blue', 'Royal Blue', '#1E5FD9'),
        color('saarthi-lite', 'green', 'Emerald Green', '#0FA968'),
        color('saarthi-lite', 'grey', 'Graphite Grey', '#5B6575')
      ],
      specs: {
        range: '85–90 km', topSpeed: '25 km/h', battery: '48V 130Ah Lead-acid (4 x 12V)', motor: '1000W BLDC',
        chargingTime: '8–10 hours', capacity: '4 passengers + driver', weight: '380 kg', brakes: 'Drum brakes (front & rear)',
        suspension: 'Telescopic front, leaf spring rear', tyres: '3.75 x 12 tube type', license: 'ICAT approved, RTO registrable', warranty: '1 year battery / 1 year vehicle'
      },
      features: ['Proven lead-acid battery system', 'Halogen headlamp with LED indicators', 'Reinforced MS chassis', 'Cushioned passenger seats', 'Side rain curtains', 'Analog-digital speedometer']
    },
    {
      id: 'saarthi-max',
      name: 'Saarthi Max',
      category: 'e-rickshaw',
      type: 'Passenger',
      shape: 'rickshaw',
      badge: 'Long Range',
      tagline: '150 km range with premium comfort',
      price: 175000,
      rating: 4.9,
      reviews: 141,
      summary: 'Our longest-range passenger e-rickshaw with a 51.2V 140Ah LFP pack, fast charging support and a premium cabin for higher daily earnings.',
      description: 'Saarthi Max is built for high-utilisation routes such as railway stations, airports and inter-sector shuttles. The 51.2V 140Ah LFP battery delivers up to 150 km per charge, and the 15A fast charger brings it from 20% to 80% in under 2.5 hours. Premium touches include a fibre-reinforced roof, ergonomic bucket-style seats, hydraulic rear shock absorbers and a GPS-enabled smart dashboard for fleet tracking.',
      colors: [
        color('saarthi-max', 'red', 'Crimson Red', '#D7263D'),
        color('saarthi-max', 'black', 'Midnight Black', '#2A2F38'),
        color('saarthi-max', 'green', 'Emerald Green', '#0FA968')
      ],
      specs: {
        range: '140–150 km', topSpeed: '25 km/h', battery: '51.2V 140Ah Li-ion (LFP)', motor: '1500W BLDC',
        chargingTime: '3–4 hours (fast charger)', capacity: '4 passengers + driver', weight: '355 kg', brakes: 'Hydraulic drum brakes + parking brake',
        suspension: 'Telescopic front, hydraulic shock rear', tyres: '3.75 x 12 tubeless', license: 'ICAT approved, RTO registrable', warranty: '5 years battery / 2 years vehicle'
      },
      features: ['GPS tracking and fleet telematics', 'Fast-charging compatible', 'FRP roof with better heat insulation', 'Bluetooth music system', 'Hydraulic rear shock absorbers', 'Smart BMS with mobile app']
    },
    {
      id: 'cargo-pro',
      name: 'Cargo Pro L5',
      category: 'e-rickshaw',
      type: 'Cargo',
      shape: 'loader',
      badge: 'Heavy Duty',
      tagline: 'Up to 500 kg payload for last-mile logistics',
      price: 160000,
      rating: 4.7,
      reviews: 167,
      summary: 'Electric loader with a 6 ft x 4 ft open deck, 500 kg payload and a high-torque motor for grocery, parcel and FMCG distribution.',
      description: 'Cargo Pro L5 is designed for businesses that move goods every day. Its 6 ft x 4 ft steel deck with drop-down side panels carries up to 500 kg, while the 1500W high-torque motor and heavy-duty differential make light work of ramps and loaded starts. With running costs of under ₹0.40 per km, it pays for itself faster than any petrol or diesel loader.',
      colors: [
        color('cargo-pro', 'orange', 'Safety Orange', '#F28C28'),
        color('cargo-pro', 'blue', 'Royal Blue', '#1E5FD9'),
        color('cargo-pro', 'white', 'Arctic White', '#E9EDF2')
      ],
      specs: {
        range: '100–110 km', topSpeed: '25 km/h', battery: '51.2V 105Ah Li-ion (LFP)', motor: '1500W high-torque BLDC',
        chargingTime: '4–5 hours', capacity: '500 kg payload', weight: '410 kg', brakes: 'Drum brakes + parking brake',
        suspension: 'Telescopic front, heavy-duty leaf spring rear', tyres: '4.00 x 12 heavy-duty', license: 'ICAT approved, RTO registrable', warranty: '3 years battery / 1 year vehicle'
      },
      features: ['6 ft x 4 ft steel cargo deck', 'Drop-down side and rear panels', 'Heavy-duty differential', 'Hill-assist controller tuning', 'Reverse camera ready wiring', 'Load-sensing rear suspension']
    },
    {
      id: 'cargo-mini',
      name: 'Cargo Box Mini',
      category: 'e-rickshaw',
      type: 'Cargo',
      shape: 'loader',
      badge: 'New Launch',
      tagline: 'Closed-body delivery van for e-commerce and food',
      price: 135000,
      rating: 4.6,
      reviews: 74,
      summary: 'Lockable closed-container e-loader with 350 kg capacity, ideal for e-commerce parcels, dairy and food delivery in dense city lanes.',
      description: 'Cargo Box Mini pairs a compact footprint with a fully enclosed, lockable aluminium container that protects goods from rain, dust and theft. A turning radius of just 3.2 metres lets it reach narrow markets and residential lanes where larger vehicles cannot go. Optional insulated container kits are available for dairy and food businesses.',
      colors: [
        color('cargo-mini', 'teal', 'Ocean Teal', '#1A9E95'),
        color('cargo-mini', 'white', 'Arctic White', '#E9EDF2'),
        color('cargo-mini', 'red', 'Crimson Red', '#D7263D')
      ],
      specs: {
        range: '90–100 km', topSpeed: '25 km/h', battery: '51.2V 80Ah Li-ion (LFP)', motor: '1200W BLDC',
        chargingTime: '3.5–4 hours', capacity: '350 kg payload', weight: '360 kg', brakes: 'Drum brakes + parking brake',
        suspension: 'Telescopic front, leaf spring rear', tyres: '3.75 x 12 tubeless', license: 'ICAT approved, RTO registrable', warranty: '3 years battery / 1 year vehicle'
      },
      features: ['Lockable aluminium container', 'Optional insulated container kit', '3.2 m turning radius', 'Interior LED cargo light', 'Branding-ready container panels', 'Digital dashboard']
    },
    {
      id: 'urban-x',
      name: 'Urban X',
      category: 'e-bike',
      type: 'E-Cycle',
      shape: 'bicycle',
      badge: 'Best Seller',
      tagline: 'Pedal-assist city e-cycle for everyday commutes',
      price: 42999,
      rating: 4.7,
      reviews: 428,
      summary: 'Lightweight pedal-assist e-cycle with a removable 36V battery, 60 km range and 5 assist levels. No licence or registration needed.',
      description: 'Urban X makes your daily commute effortless. The 250W rear hub motor and 5-level pedal assist let you ride up to 60 km on a single charge, and the frame-integrated 36V 10.4Ah battery can be removed to charge at home or office. Disc brakes, front suspension and a backlit LCD display make it as safe as it is smart.',
      colors: [
        color('urban-x', 'black', 'Stealth Black', '#2A2F38'),
        color('urban-x', 'lime', 'Volt Lime', '#7CC40F'),
        color('urban-x', 'white', 'Arctic White', '#E9EDF2')
      ],
      specs: {
        range: '50–60 km (pedal assist)', topSpeed: '25 km/h', battery: '36V 10.4Ah Li-ion (removable)', motor: '250W rear hub BLDC',
        chargingTime: '3–4 hours', capacity: '1 rider (max 100 kg)', weight: '22 kg', brakes: 'Mechanical disc (front & rear)',
        suspension: 'Front suspension fork', tyres: '27.5 x 2.1 inch', license: 'Not required', warranty: '2 years battery / 2 years frame'
      },
      features: ['5-level pedal assist + throttle', 'Removable frame-integrated battery', 'Backlit LCD display', '7-speed Shimano gears', 'Front & rear LED lights', 'Kickstand and mudguards included']
    },
    {
      id: 'trail-mtb',
      name: 'Trail MTB',
      category: 'e-bike',
      type: 'E-Cycle',
      shape: 'mtb',
      badge: 'Adventure',
      tagline: 'Electric mountain bike built for any terrain',
      price: 58999,
      rating: 4.8,
      reviews: 156,
      summary: 'Electric mountain bike with a 48V battery, hydraulic disc brakes, lockout suspension and wide 2.4 inch tyres for weekend trails.',
      description: 'Trail MTB is built for riders who want to go further off the beaten path. The 48V 13Ah battery and 350W hub motor deliver strong climbing torque, while 100 mm lockout suspension and 2.4 inch knobby tyres keep you in control on gravel and dirt. Hydraulic disc brakes provide confident stopping power in all weather.',
      colors: [
        color('trail-mtb', 'orange', 'Blaze Orange', '#F2672E'),
        color('trail-mtb', 'black', 'Stealth Black', '#2A2F38'),
        color('trail-mtb', 'blue', 'Glacier Blue', '#2E86DE')
      ],
      specs: {
        range: '60–70 km (pedal assist)', topSpeed: '25 km/h', battery: '48V 13Ah Li-ion (removable)', motor: '350W rear hub BLDC',
        chargingTime: '4–5 hours', capacity: '1 rider (max 120 kg)', weight: '25 kg', brakes: 'Hydraulic disc (front & rear)',
        suspension: '100 mm lockout front fork', tyres: '27.5 x 2.4 inch knobby', license: 'Not required', warranty: '2 years battery / 3 years frame'
      },
      features: ['Hydraulic disc brakes', '100 mm lockout suspension', '9-speed drivetrain', 'Colour LCD with ride stats', 'Puncture-resistant tyres', 'IP65 water-resistant electricals']
    },
    {
      id: 'fold-lite',
      name: 'Fold Lite',
      category: 'e-bike',
      type: 'E-Cycle',
      shape: 'folding',
      badge: 'Compact',
      tagline: 'Folds in 10 seconds, fits in any car boot',
      price: 39999,
      rating: 4.5,
      reviews: 211,
      summary: 'Compact folding e-cycle with 20 inch wheels, 45 km range and a 10-second fold — perfect for metro commuters and apartments.',
      description: 'Fold Lite is designed for multi-modal city life. Fold it in 10 seconds, carry it onto the metro or store it under your desk, then unfold and ride the last few kilometres in comfort. The 36V 7.8Ah battery is hidden in the seat post and gives up to 45 km of pedal-assisted range.',
      colors: [
        color('fold-lite', 'teal', 'Ocean Teal', '#1A9E95'),
        color('fold-lite', 'white', 'Arctic White', '#E9EDF2'),
        color('fold-lite', 'red', 'Crimson Red', '#D7263D')
      ],
      specs: {
        range: '40–45 km (pedal assist)', topSpeed: '25 km/h', battery: '36V 7.8Ah Li-ion (seat-post)', motor: '250W rear hub BLDC',
        chargingTime: '3 hours', capacity: '1 rider (max 100 kg)', weight: '18 kg', brakes: 'Mechanical disc (front & rear)',
        suspension: 'Rigid frame, comfort saddle', tyres: '20 x 1.95 inch', license: 'Not required', warranty: '2 years battery / 2 years frame'
      },
      features: ['10-second folding mechanism', 'Seat-post hidden battery', 'Weighs only 18 kg', '3 assist levels + walk mode', 'Integrated front light', 'Carry bag included']
    },
    {
      id: 'zip-s',
      name: 'Zip S',
      category: 'e-bike',
      type: 'Low-Speed Scooter',
      shape: 'scooter',
      badge: 'No Licence',
      tagline: 'Low-speed electric scooter, no licence needed',
      price: 64999,
      rating: 4.6,
      reviews: 289,
      summary: 'Low-speed electric scooter with an 80 km range, portable battery and spacious boot. No driving licence or registration required.',
      description: 'Zip S is the easiest way to go electric for students, homemakers and senior citizens. With a top speed of 25 km/h it does not need a licence or registration, and the portable 60V 30Ah battery can be charged from any household socket. A 22-litre boot, USB charger and comfortable long seat make daily errands simple.',
      colors: [
        color('zip-s', 'white', 'Pearl White', '#E9EDF2'),
        color('zip-s', 'teal', 'Ocean Teal', '#1A9E95'),
        color('zip-s', 'yellow', 'Sunrise Yellow', '#F2B705')
      ],
      specs: {
        range: '75–80 km', topSpeed: '25 km/h', battery: '60V 30Ah Li-ion (portable)', motor: '250W hub BLDC',
        chargingTime: '4–5 hours', capacity: '2 riders (max 150 kg)', weight: '78 kg', brakes: 'Front disc, rear drum',
        suspension: 'Telescopic front, dual shock rear', tyres: '3.00 x 10 tubeless', license: 'Not required (low-speed)', warranty: '3 years battery / 1 year vehicle'
      },
      features: ['No licence or registration needed', 'Portable battery, charge anywhere', '22-litre under-seat boot', 'USB charging port', 'Keyless start with remote', 'Anti-theft alarm']
    },
    {
      id: 'zip-pro',
      name: 'Zip Pro',
      category: 'e-bike',
      type: 'High-Speed Scooter',
      shape: 'scooter',
      badge: 'Flagship',
      tagline: 'High-speed smart scooter with 120 km range',
      price: 109999,
      rating: 4.8,
      reviews: 176,
      summary: 'High-speed smart electric scooter with 70 km/h top speed, 120 km range, connected app and a 7 inch TFT display.',
      description: 'Zip Pro is our most advanced two-wheeler. The 3.2 kW peak mid-drive motor reaches 70 km/h, and the 72V 40Ah battery delivers up to 120 km in Eco mode. A 7 inch TFT dashboard with turn-by-turn navigation, call alerts and ride analytics connects to the RCMotors app, while combined braking and reverse assist make city riding effortless.',
      colors: [
        color('zip-pro', 'red', 'Crimson Red', '#D7263D'),
        color('zip-pro', 'black', 'Midnight Black', '#2A2F38'),
        color('zip-pro', 'blue', 'Glacier Blue', '#2E86DE')
      ],
      specs: {
        range: '110–120 km (Eco mode)', topSpeed: '70 km/h', battery: '72V 40Ah Li-ion (fixed)', motor: '3.2 kW peak mid-drive',
        chargingTime: '5 hours (standard), 1.5 hours to 80% (fast)', capacity: '2 riders (max 150 kg)', weight: '108 kg', brakes: 'Dual disc with combined braking',
        suspension: 'Telescopic front, mono-shock rear', tyres: '90/90 x 12 tubeless', license: 'Licence & RTO registration required', warranty: '5 years battery / 3 years vehicle'
      },
      features: ['7 inch TFT with navigation', 'RCMotors connected app', 'Eco, City and Sport ride modes', 'Reverse assist and hill hold', 'Combined braking system', 'Fast-charging compatible']
    }
  ];

  const dealers = [
    { id: 'd1', name: 'Shree Ganesh E-Motors', type: 'Distributor', city: 'Noida', state: 'Uttar Pradesh', address: 'B-14, Sector 18 Market, Noida 201301', phone: '+91 98110 24561', email: 'noida@sgemotors.in', services: ['Sales', 'Service', 'Spares'] },
    { id: 'd2', name: 'Capital Green Wheels', type: 'Dealer', city: 'New Delhi', state: 'Delhi', address: '22/4 Karol Bagh Main Road, New Delhi 110005', phone: '+91 98990 45732', email: 'sales@capitalgreen.in', services: ['Sales', 'Service', 'Finance'] },
    { id: 'd3', name: 'Lucknow EV Hub', type: 'Dealer', city: 'Lucknow', state: 'Uttar Pradesh', address: 'Kapoorthala Complex, Aliganj, Lucknow 226024', phone: '+91 94150 31278', email: 'contact@lucknowevhub.in', services: ['Sales', 'Service'] },
    { id: 'd4', name: 'Patna Electric Mobility', type: 'Distributor', city: 'Patna', state: 'Bihar', address: 'Boring Road Crossing, Patna 800001', phone: '+91 93340 58219', email: 'info@patnaem.in', services: ['Sales', 'Service', 'Spares', 'Finance'] },
    { id: 'd5', name: 'Jaipur Volt Point', type: 'Dealer', city: 'Jaipur', state: 'Rajasthan', address: 'Tonk Road, Near Gandhi Nagar Mod, Jaipur 302015', phone: '+91 94140 67390', email: 'jaipur@voltpoint.in', services: ['Sales', 'Service'] },
    { id: 'd6', name: 'Kolkata E-Ride Centre', type: 'Distributor', city: 'Kolkata', state: 'West Bengal', address: '118 Park Street, Kolkata 700016', phone: '+91 98300 72416', email: 'kolkata@eridecentre.in', services: ['Sales', 'Service', 'Spares'] },
    { id: 'd7', name: 'Pune Smart Mobility', type: 'Dealer', city: 'Pune', state: 'Maharashtra', address: 'FC Road, Shivajinagar, Pune 411005', phone: '+91 98220 13584', email: 'pune@smartmobility.in', services: ['Sales', 'Service', 'Finance'] },
    { id: 'd8', name: 'Mumbai Green Auto', type: 'Dealer', city: 'Mumbai', state: 'Maharashtra', address: 'LBS Marg, Kurla West, Mumbai 400070', phone: '+91 98670 29341', email: 'mumbai@greenauto.in', services: ['Sales', 'Service'] },
    { id: 'd9', name: 'Ahmedabad EV World', type: 'Distributor', city: 'Ahmedabad', state: 'Gujarat', address: 'SG Highway, Near Thaltej Cross Road, Ahmedabad 380054', phone: '+91 98250 46172', email: 'info@evworld-amd.in', services: ['Sales', 'Service', 'Spares', 'Finance'] },
    { id: 'd10', name: 'Bengaluru Electric Hub', type: 'Dealer', city: 'Bengaluru', state: 'Karnataka', address: '100 Feet Road, Indiranagar, Bengaluru 560038', phone: '+91 98450 81263', email: 'blr@electrichub.in', services: ['Sales', 'Service'] },
    { id: 'd11', name: 'Chennai Volt Motors', type: 'Dealer', city: 'Chennai', state: 'Tamil Nadu', address: 'Anna Salai, Teynampet, Chennai 600018', phone: '+91 98410 59327', email: 'chennai@voltmotors.in', services: ['Sales', 'Service', 'Finance'] },
    { id: 'd12', name: 'Hyderabad E-Wheels', type: 'Distributor', city: 'Hyderabad', state: 'Telangana', address: 'Begumpet Main Road, Hyderabad 500016', phone: '+91 98490 37416', email: 'hyd@ewheels.in', services: ['Sales', 'Service', 'Spares'] },
    { id: 'd13', name: 'Indore Green Drive', type: 'Dealer', city: 'Indore', state: 'Madhya Pradesh', address: 'AB Road, Vijay Nagar, Indore 452010', phone: '+91 98260 74582', email: 'indore@greendrive.in', services: ['Sales', 'Service'] },
    { id: 'd14', name: 'Guwahati EV Point', type: 'Dealer', city: 'Guwahati', state: 'Assam', address: 'GS Road, Christian Basti, Guwahati 781005', phone: '+91 94350 26813', email: 'ghy@evpoint.in', services: ['Sales', 'Service'] },
    { id: 'd15', name: 'Chandigarh E-Mobility', type: 'Service Centre', city: 'Chandigarh', state: 'Chandigarh', address: 'Industrial Area Phase 1, Chandigarh 160002', phone: '+91 98140 63195', email: 'chd@emobility.in', services: ['Service', 'Spares'] },
    { id: 'd16', name: 'Varanasi Electric Wheels', type: 'Service Centre', city: 'Varanasi', state: 'Uttar Pradesh', address: 'Sigra Chauraha, Varanasi 221010', phone: '+91 94510 82734', email: 'vns@electricwheels.in', services: ['Service', 'Spares'] }
  ];

  const blogs = [
    {
      id: 'e-rickshaw-earnings-guide',
      title: 'How Much Can You Earn With an E-Rickshaw in 2026? A Complete Breakdown',
      category: 'Business',
      date: '2026-11-12',
      author: 'Rohit Malhotra',
      readTime: 7,
      image: 'assets/images/blog/blog-earnings.svg',
      excerpt: 'We analysed data from 1,200 Saarthi drivers to calculate real daily income, running costs and payback period for a passenger e-rickshaw.',
      content: `
        <p>For lakhs of drivers across India, the e-rickshaw has become the most reliable path to a steady, self-employed income. But how much does a driver actually take home after charging, maintenance and EMI? We analysed anonymised trip data from 1,200 Saarthi drivers across Delhi NCR, Lucknow, Patna and Kolkata to find out.</p>
        <h2>Average daily revenue</h2>
        <p>A full-time driver covering 90–110 km a day typically completes 35–45 shared trips. At an average fare of ₹15–20 per passenger, daily gross revenue ranges from <strong>₹1,200 to ₹1,800</strong>, with station and market routes at the higher end.</p>
        <h2>Running costs are where electric wins</h2>
        <p>Charging a 51.2V 105Ah lithium battery from empty costs about ₹55–70 at domestic tariffs. That works out to roughly <strong>₹0.50–0.60 per km</strong> — compared with ₹2.80–3.20 per km for a CNG auto. Annual maintenance for a lithium e-rickshaw averages ₹6,000–8,000, mostly brake shoes, tyres and periodic checks.</p>
        <h2>Payback period</h2>
        <p>With a down payment of ₹30,000 and an EMI of around ₹5,200 per month, most drivers in our study cleared the loan within 22–26 months while still taking home ₹25,000–32,000 per month. After the loan is closed, monthly take-home rises by the full EMI amount.</p>
        <blockquote>“I paid off my Saarthi Plus in 23 months. Now I'm saving to buy a second one and hire a driver.” — Ramesh Kumar, Noida</blockquote>
        <h2>Tips to maximise earnings</h2>
        <ul>
          <li>Charge overnight on off-peak tariffs where available.</li>
          <li>Choose a lithium battery — the extra range adds 8–10 trips a day.</li>
          <li>Keep tyre pressure correct; under-inflation can cut range by 10%.</li>
          <li>Register with local transport aggregators for peak-hour demand.</li>
        </ul>
        <p>Want a personalised earnings estimate for your city? Visit your nearest RCMotors dealer or book a test ride and our team will walk you through the numbers.</p>`
    },
    {
      id: 'lithium-vs-lead-acid',
      title: 'Lithium-ion vs Lead-acid Batteries: Which Is Right for Your E-Rickshaw?',
      category: 'Technology',
      date: '2026-10-28',
      author: 'Ananya Desai',
      readTime: 6,
      image: 'assets/images/blog/blog-battery.svg',
      excerpt: 'Upfront price, lifespan, range and total cost of ownership — we compare both battery chemistries side by side.',
      content: `
        <p>Choosing a battery is the single biggest decision when buying an e-rickshaw. It affects your upfront cost, daily range, charging time and how often you will need a replacement. Here is how the two most common options compare.</p>
        <h2>Lead-acid: lower upfront cost</h2>
        <p>Lead-acid batteries have powered e-rickshaws for over a decade. A 48V set of four 12V batteries costs significantly less upfront and can be serviced almost anywhere. However, they weigh around 120 kg, take 8–10 hours to charge and typically last 12–15 months under daily commercial use.</p>
        <h2>Lithium-ion (LFP): lower lifetime cost</h2>
        <p>Lithium iron phosphate (LFP) packs are lighter (around 45 kg), charge in 4–5 hours and last 2,000+ charge cycles — roughly 5–6 years for most drivers. They also maintain consistent power output as they discharge, so your vehicle does not slow down late in the day.</p>
        <h2>Total cost over five years</h2>
        <p>Over five years, a lead-acid driver will typically replace batteries three to four times. When you add up replacements and the lost earnings from shorter range, lithium usually works out <strong>30–40% cheaper</strong> overall.</p>
        <h2>Our recommendation</h2>
        <ul>
          <li><strong>Choose lithium</strong> if you drive full-time, more than 70 km a day.</li>
          <li><strong>Choose lead-acid</strong> for part-time use or very tight budgets.</li>
        </ul>
        <p>All RCMotors lithium models come with a smart BMS and up to five years of battery warranty, so you can switch with confidence.</p>`
    },
    {
      id: 'pm-e-drive-subsidy',
      title: 'PM E-DRIVE Scheme Explained: Subsidies Available on Electric Three-Wheelers',
      category: 'Policy',
      date: '2026-10-10',
      author: 'Vikram Singh',
      readTime: 5,
      image: 'assets/images/blog/blog-policy.svg',
      excerpt: 'Understand how central and state EV incentives work, who is eligible, and how your dealer applies the subsidy at the time of purchase.',
      content: `
        <p>Government incentives can significantly reduce the cost of buying an electric three-wheeler. Here is a plain-language guide to how they work and how to claim them.</p>
        <h2>How the demand incentive works</h2>
        <p>Under the central EV support scheme, eligible e-rickshaws and e-carts with approved lithium batteries receive a demand incentive linked to battery capacity. The incentive is passed on directly by the dealer as a discount at the time of purchase — you do not need to apply separately.</p>
        <h2>Eligibility</h2>
        <ul>
          <li>The model must be approved and listed by the manufacturer under the scheme.</li>
          <li>It must use an advanced (lithium) battery meeting localisation norms.</li>
          <li>The buyer must provide Aadhaar-based verification at the dealership.</li>
        </ul>
        <h2>State incentives</h2>
        <p>Several states, including Delhi, Uttar Pradesh, Bihar and Maharashtra, offer additional benefits such as registration fee and road tax waivers, and in some cases extra purchase incentives. These vary over time, so always confirm current rules with your dealer.</p>
        <p><em>Note: Scheme amounts and eligibility are revised periodically. This article is a general guide; please check the official notification or ask your RCMotors dealer for current figures.</em></p>`
    },
    {
      id: 'e-bike-commute-tips',
      title: '10 Smart Tips to Get More Range From Your Electric Bike',
      category: 'Tips & Guides',
      date: '2026-09-22',
      author: 'Neha Kapoor',
      readTime: 4,
      image: 'assets/images/blog/blog-commute.svg',
      excerpt: 'Simple riding and maintenance habits that can add 10–20% to your e-bike or e-scooter range without spending a rupee.',
      content: `
        <p>Range anxiety is the most common concern for new e-bike riders. The good news is that a few simple habits can add 10–20% to every charge.</p>
        <h2>Riding habits</h2>
        <ol>
          <li><strong>Use lower assist levels on flat roads</strong> and save higher levels for climbs.</li>
          <li><strong>Start gently.</strong> Hard acceleration from a standstill uses the most energy.</li>
          <li><strong>Pedal along</strong> on e-cycles — even light pedalling extends range noticeably.</li>
          <li><strong>Use Eco mode</strong> on scooters for daily commutes.</li>
          <li><strong>Anticipate stops</strong> and coast instead of braking late.</li>
        </ol>
        <h2>Maintenance habits</h2>
        <ol start="6">
          <li><strong>Check tyre pressure weekly.</strong> Soft tyres add rolling resistance.</li>
          <li><strong>Keep the chain clean and lubricated</strong> on e-cycles.</li>
          <li><strong>Avoid draining the battery to 0%.</strong> Recharge at 20–30%.</li>
          <li><strong>Store the battery indoors</strong> away from direct sun and heat.</li>
          <li><strong>Get a free check-up</strong> at your RCMotors service centre every 3 months.</li>
        </ol>
        <p>Follow these tips and you will not only ride further, but your battery will also last longer.</p>`
    },
    {
      id: 'rcmotors-500-dealers',
      title: 'RCMotors Crosses 500 Dealer Touchpoints Across 18 States',
      category: 'Company News',
      date: '2026-09-05',
      author: 'RCMotors Newsroom',
      readTime: 3,
      image: 'assets/images/blog/blog-network.svg',
      excerpt: 'Our sales and service network now reaches over 500 locations, bringing RCMotors vehicles within 25 km of most customers in North and East India.',
      content: `
        <p>RCMotors today announced that its sales and service network has crossed <strong>500 dealer touchpoints across 18 states</strong>, making it one of the fastest-growing electric three-wheeler networks in the country.</p>
        <h2>Closer to customers</h2>
        <p>The expansion means that more than 80% of RCMotors customers in Uttar Pradesh, Bihar, Delhi NCR and West Bengal are now within 25 km of an authorised service point. Every new outlet is equipped with diagnostic tools, genuine spares and trained technicians.</p>
        <h2>Next phase</h2>
        <p>Over the next 12 months, the company plans to add 200 more touchpoints with a focus on Maharashtra, Gujarat, Karnataka and the North-East, along with 50 battery-swap stations for fleet customers.</p>
        <p>Entrepreneurs interested in joining the network can apply through the <a href="become-dealer.html">Become a Dealer</a> page.</p>`
    },
    {
      id: 'ev-maintenance-checklist',
      title: 'Monsoon Maintenance Checklist for E-Rickshaws and E-Scooters',
      category: 'Tips & Guides',
      date: '2026-08-18',
      author: 'Arjun Mehta',
      readTime: 5,
      image: 'assets/images/blog/blog-service.svg',
      excerpt: 'Waterlogged roads and humidity can be tough on electric vehicles. Use this checklist to keep your EV running safely through the rains.',
      content: `
        <p>Modern electric vehicles are designed to handle rain, but a little extra care during the monsoon goes a long way towards preventing breakdowns and protecting your battery.</p>
        <h2>Before the monsoon</h2>
        <ul>
          <li>Inspect wiring harnesses and connectors for cracks or loose joints.</li>
          <li>Check brake shoes and pads — wet roads demand better braking.</li>
          <li>Replace worn tyres; tread depth matters more on wet surfaces.</li>
          <li>Make sure rain curtains and seat covers are in good condition.</li>
        </ul>
        <h2>During the monsoon</h2>
        <ul>
          <li>Avoid driving through water deeper than the bottom of the wheel hubs.</li>
          <li>Never charge a wet vehicle; wipe down the charging port first.</li>
          <li>Park under cover wherever possible.</li>
          <li>If the vehicle is submerged, do not switch it on — call roadside assistance.</li>
        </ul>
        <h2>Free monsoon check-up</h2>
        <p>Every year from June to September, all RCMotors service centres offer a free 20-point monsoon inspection. <a href="contact.html">Contact us</a> to book a slot.</p>`
    }
  ];

  const formatPrice = (n) => '₹' + Number(n).toLocaleString('en-IN');

  global.VR_DATA = Object.freeze({ products, dealers, blogs, SPEC_LABELS, formatPrice });
})(typeof window !== 'undefined' ? window : globalThis);
