export const phone = '+919119996903'
export const displayPhone = '+91 9119996903'
export const email = 'your@professorfix.in'
export const whatsappText = encodeURIComponent('Hello ProfessorFix, I need repair service')
export const whatsappUrl = `https://wa.me/919119996903?text=${whatsappText}`

export const navItems = [
  ['home', 'Home'],
  ['services', 'Services'],
  ['pricing', 'Price List'],
  ['booking', 'Book'],
  ['dashboard', 'Customer'],
  ['contact', 'Contact'],
]

export const portalItems = [
  ['dashboard', 'Customer Login'],
  ['technician', 'Technician Panel'],
  ['admin', 'Admin Panel'],
]

export const serviceAreas = [
  'Gomti Nagar',
  'Alambagh',
  'Indira Nagar',
  'Vikas Nagar',
  'Rajajipuram',
  'Mahanagar',
  'Chinhat',
  'Jankipuram',
  'Kursi Road',
  'Sultanpur Road',
  'Aliganj',
  'Telibagh',
  'Delhi',
  'Noida',
  'Kolkata',
]

export const services = [
  {
    icon: '❄️',
    title: 'AC Repair & Service',
    text: 'Gas refill, PCB repair, foam jet service, installation, and all AC types.',
    price: 'Starts at ₹149',
  },
  {
    icon: '🧊',
    title: 'Refrigerator Repair',
    text: 'Compressor, thermostat, gas charging, cooling, frost-free, and all brands.',
    price: 'Check-up ₹199',
  },
  {
    icon: '🫧',
    title: 'Washing Machine Repair',
    text: 'Front load, top load, semi-auto, PCB, motor, drum, leakage, and noise issues.',
    price: 'Check-up ₹199',
  },
  {
    icon: '🔧',
    title: 'Installation Services',
    text: 'AC installation, relocation, pipe fitting, purifier and washing machine setup.',
    price: 'Starts at ₹399',
  },
  {
    icon: '🧯',
    title: 'Gas Refilling',
    text: 'Leak inspection, refrigerant gas charging, capillary and cooling coil work.',
    price: 'AC gas ₹2800',
  },
  {
    icon: '🔩',
    title: 'Spare Parts Replacement',
    text: 'Genuine parts for AC, fridge, washing machine, and water purifiers with warranty.',
    price: '+ labour charge',
  },
]

export const pricing = {
  AC: [
    ['Lite AC Service', '₹499'],
    ['Foam Jet AC Service', '₹599'],
    ['Repair & Gas Charging', '₹2800'],
    ['Split AC Installation', '₹1499'],
    ['Window AC Installation', '₹799'],
    ['Split AC Uninstallation', '₹699'],
    ['Non-Inverter PCB Repair', '₹1500'],
    ['Inverter PCB Repair', '₹4500'],
    ['Compressor 1.5 Ton', '₹8500'],
    ['Copper Condenser Coil 1.5 Ton', '₹4800'],
  ],
  Fridge: [
    ['Single Door Check-up', '₹199'],
    ['Gas Charge Single Door', '₹1600'],
    ['Compressor Single Door with Relay+OLP+Capacitor', '₹3500'],
    ['Inverter PCB Repair', '₹2000'],
    ['Door Gasket', '₹1000'],
    ['Thermostat', '₹700'],
    ['Double Door Gas Charge', '₹1950'],
    ['Double Door Compressor <500L', '₹5400'],
    ['Side-by-Side Gas Charge', '₹2400'],
    ['Side-by-Side Compressor', '₹6599'],
  ],
  Washing: [
    ['Washing Machine Check-up', '₹199'],
    ['Installation', '₹399'],
    ['Wash Motor Semi Auto', '₹1768'],
    ['Spin Motor Semi Auto', '₹2000'],
    ['Top Load PCB Repair', '₹1700'],
    ['Front Load PCB Repair', '₹2600'],
    ['Drum Bearing with Cleaning', '₹2700'],
    ['Direct Drive Motor', '₹4000'],
    ['Chemical Wash Top Load', '₹1300'],
    ['Gasket / Door Diaphragm', '₹2000'],
  ],
  Purifier: [
    ['Water Purifier Check-up', '₹299'],
    ['Installation', '₹450'],
    ['Uninstallation', '₹400'],
    ['RO Membrane <3000 TDS', '₹1500'],
    ['PCB Repair', '₹1199'],
    ['Booster Pump 75-100 GPD', '₹1599'],
    ['Regular Service 10 inch', '₹1000'],
    ['Full Service 10 inch', '₹2701'],
    ['Pressure Tank', '₹3299'],
    ['UV Lamp 8W', '₹549'],
  ],
}

export const reviews = [
  ['Priya Gupta', 'Gomti Nagar', 'My AC was repaired the same day. Clean work and transparent pricing.'],
  ['Rohit Verma', 'Alambagh', 'Technician explained the fridge issue clearly and fixed it at home.'],
  ['Sunita Srivastava', 'Hazratganj', 'Very professional washing machine service. Booking on WhatsApp was easy.'],
  ['Arvind Kumar', 'Aashiana', 'Fast response and genuine spare parts. Recommended for families.'],
  ['Neha Khanna', 'Indira Nagar', 'The team arrived on time and cleaned the area after repair.'],
  ['Manish Sharma', 'Vikas Nagar', 'Good service for my RO purifier. No hidden charge.'],
]

export const jobs = [
  {
    id: 'PF-2406',
    customer: 'Priya Gupta',
    phone: '+91 98765 43210',
    address: 'House 42, Gomti Nagar, Lucknow',
    area: 'Gomti Nagar',
    appliance: 'AC',
    service: 'Foam Jet Service',
    issue: 'Low cooling and dust buildup',
    technician: 'Rajesh Kumar',
    status: 'In Progress',
    slot: 'Today, 12PM - 5PM',
    parts: 'Foam wash, drain pipe',
    bill: 699,
  },
  {
    id: 'PF-2407',
    customer: 'Rohit Verma',
    phone: '+91 91234 56789',
    address: 'Near Metro Station, Alambagh, Lucknow',
    area: 'Alambagh',
    appliance: 'Fridge',
    service: 'Cooling Check-up',
    issue: 'No cooling',
    technician: 'Amit Sharma',
    status: 'Pending',
    slot: 'Tomorrow, 8AM - 12PM',
    parts: 'Inspection pending',
    bill: 199,
  },
  {
    id: 'PF-2408',
    customer: 'Neha Khanna',
    phone: '+91 99887 77665',
    address: 'Sector 11, Indira Nagar, Lucknow',
    area: 'Indira Nagar',
    appliance: 'Washing Machine',
    service: 'Drain Repair',
    issue: 'Water leakage',
    technician: 'Suresh Yadav',
    status: 'Done',
    slot: 'Yesterday, 5PM - 8PM',
    parts: 'Drain bellow',
    bill: 590,
  },
]
