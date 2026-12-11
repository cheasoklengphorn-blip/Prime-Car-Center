const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

let cars = [
    {
        id: 1,
        seller: 'TOU',
        avatar: 'https://images.unsplash.com/photo-1728577740843-5f29c7586afe?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
        title: ' Toyota Supra Mk4 (A80) ',
        year: 1998,
        mileage: '45,000 km',
        engine: '3.0L 2JZ-GTE Twin-Turbo Inline-6',
        color: 'Renaissance Red',
        bodyType: 'Coupe',
        transmission: '6-Speed Manua',
        fuel: 'Petrol',
        price: 98.123,
        image: 'https://strapi.biru.my/uploads/toyota_supra_mk4_3_4f4fe468ac.webp',
        description: 'រថយន្តស្ព័រជប៉ុនក្នុងក្តីស្រមៃ Toyota Supra Mk4 (A80) បំពាក់ម៉ាស៊ីន 2JZ-GTE Twin-Turbo ដ៏មានអានុភាព រូបរាងបែប Sport ទាក់ទាញ សំណុំដើមស្អាត កម្រមាននៅលើទីផ្សារ។',
        status: 'In Transit',
        location: 'Phnom Penh - Prime Car Center Showroom',
        saved: false
    },
    {
        id: 2,
        seller: 'TRA',
        avatar: 'https://images.unsplash.com/photo-1740252117044-2af197eea287?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
        title: 'Bentley Continental GT',
        year: 2026,
        mileage: '1,500 km',
        engine: '4.0L Twin-Turbo V8 Plug-in Hybrid',
        color: 'Beluga',
        bodyType: 'Coupe',
        transmission: '8-Speed Dual-Clutch',
        fuel: 'Plug-in Hybrid',
        price: 317.255,
        image: 'https://www.bentleymotors.com/content/dam/bm/websites/bmcom/bentleymotors-com/models/27my/gt-speed/image-updates/GT%20Speed%20Range%20Hero%207x3.jpg/_jcr_content/renditions/original.image_file.1824.782.file/GT%20Speed%20Range%20Hero%207x3.jpg',
        description: 'រថយន្ត Grand Tourer ប្រណីត Bentley Continental GT Range បំពាក់ម៉ាស៊ីន 4.0L Twin-Turbo V8 Plug-in Hybrid រួមបញ្ចូលភាពប្រណីតធ្វើដោយដៃ និងកម្លាំងខ្លាំងក្លា។',
        status: 'Ready for Pickup',
        location: 'Prime Car Center Showroom',
        saved: false
    },
    {
        id: 3,
        seller: 'PHEAP',
        avatar: 'https://plus.unsplash.com/premium_photo-1739786995646-480d5cfd83dc?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
        title: 'Porsche 911',
        year: 2026,
        mileage: '1,500 km',
        engine: '3.0L Twin-Turbo Flat-6',
        color: 'Ice Grey Metallic',
        bodyType: 'Coupe',
        transmission: 'Aut6-Speed Manualo',
        fuel: 'Petrol',
        price: 148.123,
        image: 'https://hips.hearstapps.com/hmg-prod/images/2025-porsche-911-carrera-t-103-69371b6c2a013.jpg?crop=0.809xw:0.683xh;0.107xw,0.202xh&resize=2048:*',
        description: 'រថយន្តស្ព័រអាល្លឺម៉ង់ដ៏ល្បីល្បាញ 2026 Porsche 911 (Carrera T) បំពាក់ម៉ាស៊ីន 3.0L Twin-Turbo Flat-6 កម្លាំង 388 សេះ ផ្តល់នូវការបើកបរដ៏រស់រវើក រូបរាងទាក់ទាញទាន់សម័យ និងបច្ចេកវិទ្យាទំនើបចុងក្រោយ។។',
        status: 'Available',
        location: 'Phnom Penh - Prime Car Center Showroom',
        saved: false
    },
    {
        id: 4,
        seller: 'LENG',
        avatar: 'https://images.unsplash.com/photo-1772371272228-f4a8247cfe6d?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
        title: 'Nissan Skyline GT-R (R34)',
        year: 1999,
        mileage: '52,000 km',
        engine: '2.6L RB26DETT Twin-Turbo Inline-6',
        color: 'Bayside Blue',
        bodyType: 'Coupe',
        transmission: '6-Speed Manual',
        fuel: 'Gasoline',
        price: 165.123,
        image: 'https://i.ebayimg.com/images/g/BccAAOSwTGBla1IP/s-l1600.webp',
        description: 'រថយន្តស្ព័រ JDM ដ៏ល្បីល្បាញ Nissan Skyline GT-R (R34) ពណ៌ Bayside Blue បំពាក់ម៉ាស៊ីន RB26DETT Twin-Turbo និងប្រព័ន្ធបើកបរកង់ទាំងបួន ATTESA E-TS AWD ផ្តល់នូវសមត្ថភាពបើកបរដ៏អស្ចារ្យ និងជាទីប្រាថ្នារបស់អ្នកប្រមូលរថយន្ត។',
        status: 'Available',
        location: 'Phnom Penh - Prime Car Center Showroom',
        saved: false
    },
    {
        id: 5,
        seller: 'KAI',
        avatar: 'https://images.unsplash.com/photo-1740252117027-4275d3f84385?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
        title: 'BRABUS WIDESTAR For Mercedes – W 465 – AMG G 63',
        year: 2025,
        mileage: '11,000 km',
        engine: '4.0L Twin-Turbo V8 (BRABUS 800 PowerXtra)',
        color: 'Obsidian Black Metallic',
        bodyType: 'SUV',
        transmission: '9-Speed Automatic (AMG SPEEDSHIFT TCT 9G)',
        fuel: 'Gasoline',
        price: 522.555,
        image: 'https://www.brabus.com/_Resources/Persistent/0/d/7/5/0d758eec628ceaffb4e30e63d304cfaf7f583a4e/465-234-00-1387x780.jpg',
        description: 'រថយន្ត SUV ប្រណីតកំពូលអានុភាព BRABUS WIDESTAR បង្កើតឡើងលើម៉ូដែល Mercedes-AMG G 63 (W465) បំពាក់ឈុតតែង Widestar ដ៏អង់អាច ម៉ាស៊ីន 4.0L Twin-Turbo V8 កម្លាំង 800 សេះ ជាមួយការតុបតែងផ្នែកខាងក្នុងបែបប្រណីតឥតខ្ចោះ។',
        status: 'In Transit',
        location: 'Phnom Penh - Prime Car Center Showroom',
        saved: false
    },
    {
        id: 6,
        seller: 'REIL',
        avatar: 'https://images.unsplash.com/photo-1740252117013-4fb21771e7ca?q=80&w=1160&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
        title: '2025 BMW M4 CS',
        year: 2025,
        mileage: '1,200 km',
        engine: '3.0L M TwinPower Turbo Inline-6',
        color: 'Isle of Man Green Metallic',
        bodyType: 'Coupe',
        transmission: '8-Speed M Steptronic Automatic',
        fuel: 'Gasoline',
        price: 124.675,
        image: 'https://f1rst-motors.s3.me-central-1.amazonaws.com/cars%2F1715245122339-P90548594_highRes_the-all-new-bmw-m4-c.jpg',
        description: 'រថយន្តស្ព័រជំនាន់ពិសេស 2025 BMW M4 CS ពណ៌ Isle of Man Green Metallic បំពាក់ម៉ាស៊ីន 3.0L Twin-Turbo 6 ស៊ីឡាំង កម្លាំង 543 សេះ ប្រព័ន្ធបើកបរកង់ទាំងបួន M xDrive និងគ្រឿងបន្លាស់ Carbon Fiber ស្រាលស្ងើកសម្រាប់ការបើកបរល្បឿនលឿនដ៏អស្ចារ្យ។',
        status: 'Available',
        location: 'Phnom Penh - Prime Car Center Showroom',
        saved: false
    }
];

let bookings = [
    { id: 1, date: '2026-12-12', time: '10:00 AM', event: 'Test Drive - Blue Audi (PSD) with Mulika lelia' },
    { id: 2, date: '2026-12-14', time: '02:30 PM', event: 'Delivery - Bentley to Rabin' }
];

let users = [];

// --- Page Routes ---
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'public', 'listing.html')));
app.get('/dashboard', (req, res) => res.sendFile(path.join(__dirname, 'public', 'dashboard.html')));
app.get('/listing', (req, res) => res.sendFile(path.join(__dirname, 'public', 'listing.html')));
app.get('/calendar', (req, res) => res.sendFile(path.join(__dirname, 'public', 'calendar.html')));
app.get('/tracking', (req, res) => res.sendFile(path.join(__dirname, 'public', 'tracking.html')));
app.get('/search', (req, res) => res.sendFile(path.join(__dirname, 'public', 'search.html')));
app.get('/settings', (req, res) => res.sendFile(path.join(__dirname, 'public', 'settings.html')));
app.get('/help', (req, res) => res.sendFile(path.join(__dirname, 'public', 'help.html')));
app.get('/login', (req, res) => res.sendFile(path.join(__dirname, 'public', 'login.html')));
app.get('/car-detail', (req, res) => res.sendFile(path.join(__dirname, 'public', 'car-detail.html')));

// --- API Routes ---
app.get('/api/cars', (req, res) => {
    const { q, transmission, fuel, savedOnly } = req.query;
    let result = [...cars];

    if (q) {
        const keyword = q.toLowerCase();
        result = result.filter(c =>
            c.title.toLowerCase().includes(keyword) ||
            c.seller.toLowerCase().includes(keyword) ||
            c.bodyType.toLowerCase().includes(keyword)
        );
    }
    if (transmission && transmission !== 'All') {
        result = result.filter(c => c.transmission.toLowerCase() === transmission.toLowerCase());
    }
    if (fuel && fuel !== 'All') {
        result = result.filter(c => c.fuel.toLowerCase() === fuel.toLowerCase());
    }
    if (savedOnly === 'true') {
        result = result.filter(c => c.saved);
    }

    res.json(result);
});

app.get('/api/cars/export', (req, res) => {
    const headers = ['ID,Title,Seller,Year,BodyType,Transmission,Fuel,Price,Status,Location'];
    const rows = cars.map(c =>
        `${c.id},"${c.title}","${c.seller}",${c.year},${c.bodyType},${c.transmission},${c.fuel},${c.price},"${c.status}","${c.location}"`
    );
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="dashiq-cars.csv"');
    res.send([headers, ...rows].join('\n'));
});

app.get('/api/cars/:id', (req, res) => {
    const car = cars.find(c => c.id === Number(req.params.id));
    if (!car) return res.status(404).json({ message: 'Car not found' });
    res.json(car);
});

app.post('/api/cars', (req, res) => {
    const { title, seller, year, mileage, engine, color, bodyType, transmission, fuel, price, image, description } = req.body;
    if (!title || !price) {
        return res.status(400).json({ message: 'Title and price are required' });
    }
    const newCar = {
        id: Date.now(),
        seller: seller || 'Prime Car Seller',
        avatar: 'https://i.pravatar.cc/100?img=33',
        title,
        year: Number(year) || 2025,
        mileage: mileage || '0 km',
        engine: engine || '2.0L Turbo',
        color: color || 'Black',
        bodyType: bodyType || 'Hatchback',
        transmission: transmission || 'Auto',
        fuel: fuel || 'Diesel',
        price: Number(price),
        image: image || 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=80',
        description: description || 'រថយន្តថ្មីស្អាត គុណភាពខ្ពស់ មានការធានាត្រឹមត្រូវពីក្រុមហ៊ុន។',
        status: 'Available',
        location: 'Main Showroom',
        saved: false
    };
    cars.unshift(newCar);
    res.status(201).json(newCar);
});

app.patch('/api/cars/:id/bookmark', (req, res) => {
    const car = cars.find(c => c.id === Number(req.params.id));
    if (!car) return res.status(404).json({ message: 'Car not found' });
    car.saved = !car.saved;
    res.json(car);
});

app.get('/api/stats', (req, res) => {
    const totalRevenue = cars.reduce((sum, c) => sum + c.price, 0);
    res.json({
        availableCars: cars.length,
        monthlyRevenue: totalRevenue,
        activeBookings: bookings.length,
        recentCars: cars.slice(0, 3)
    });
});

app.get('/api/bookings', (req, res) => res.json(bookings));
app.post('/api/bookings', (req, res) => {
    const { date, time, event } = req.body;
    const item = { id: Date.now(), date, time, event };
    bookings.push(item);
    res.status(201).json(item);
});

app.post('/api/auth/register', (req, res) => {
    const { fullName, email, password } = req.body;
    if (users.some(u => u.email === email)) {
        return res.status(400).json({ message: 'Email already registered' });
    }
    const user = { id: Date.now(), fullName, email, password };
    users.push(user);
    res.status(201).json({ message: 'Account created successfully', user: { id: user.id, fullName, email } });
});

app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    const found = users.find(u => u.email === email && u.password === password);
    if (!found && !(email && password)) {
        return res.status(401).json({ message: 'Invalid email or password' });
    }
    res.json({
        message: 'Logged in successfully',
        user: found ? { id: found.id, fullName: found.fullName, email: found.email } : { email }
    });
});

app.listen(PORT, () => {
    console.log(`Prime Car server running at http://localhost:${PORT}`);
});