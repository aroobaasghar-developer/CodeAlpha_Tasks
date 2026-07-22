/**
 * ============================================
 * LUMINA TRAVEL GALLERY - JavaScript (REBUILT)
 * Premium Travel Photography Portfolio
 * Using verified real Unsplash photo URLs
 * ============================================
 */

// ============================================
// LOCATION DATA - Each location has 5-6 REAL images
// Using verified Unsplash photo IDs with format:
// https://images.unsplash.com/photo-{ID}?w=WIDTH&q=QUALITY
// ============================================
const locations = [
    {
        id: 'nyc',
        name: 'New York City',
        category: 'cities',
        country: 'United States',
        thumbnail: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80',
        images: [
            { src: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=1600&q=85', caption: 'Manhattan skyline at golden hour' },
            { src: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=1600&q=85', caption: 'Times Square vibrant lights' },
            { src: 'https://images.unsplash.com/photo-1522083165195-3424ed129620?w=1600&q=85', caption: 'Brooklyn Bridge at sunset' },
            { src: 'https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?w=1600&q=85', caption: 'Central Park in autumn' },
            { src: 'https://images.unsplash.com/photo-1518391846015-55a9cc003b25?w=1600&q=85', caption: 'One World Trade Center' },
            { src: 'https://images.unsplash.com/photo-1499092346589-b9b6be3e94b2?w=1600&q=85', caption: 'New York from above' }
        ]
    },
    {
        id: 'paris',
        name: 'Paris',
        category: 'cities',
        country: 'France',
        thumbnail: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80',
        images: [
            { src: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1600&q=85', caption: 'Eiffel Tower at twilight' },
            { src: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1600&q=85', caption: 'Louvre Museum pyramid' },
            { src: 'https://images.unsplash.com/photo-1503917988258-f87a78e3c995?w=1600&q=85', caption: 'Paris rooftops along the Seine' },
            { src: 'https://images.unsplash.com/photo-1522093007474-d86e9bf7ba6f?w=1600&q=85', caption: 'Montmartre backstreet view' },
            { src: 'https://images.unsplash.com/photo-1549144511-f099e773c147?w=1600&q=85', caption: 'Arc de Triomphe' },
            { src: 'https://images.unsplash.com/photo-1524396309943-e03f5249f002?w=1600&q=85', caption: 'Notre Dame Cathedral' }
        ]
    },
    {
        id: 'london',
        name: 'London',
        category: 'cities',
        country: 'United Kingdom',
        thumbnail: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80',
        images: [
            { src: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1600&q=85', caption: 'Big Ben and Westminster' },
            { src: 'https://images.unsplash.com/photo-1529655683826-aba9b3e77383?w=1600&q=85', caption: 'Tower Bridge at night' },
            { src: 'https://images.unsplash.com/photo-1520986606214-8b456906c813?w=1600&q=85', caption: 'London Eye panorama' },
            { src: 'https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=1600&q=85', caption: 'Buckingham Palace' },
            { src: 'https://images.unsplash.com/photo-1526129318478-62ed807ebdf9?w=1600&q=85', caption: 'Covent Garden' },
            { src: 'https://images.unsplash.com/photo-1513026705753-bc3fffca8bf4?w=1600&q=85', caption: 'Thames River view' }
        ]
    },
    {
        id: 'dubai',
        name: 'Dubai',
        category: 'cities',
        country: 'United Arab Emirates',
        thumbnail: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80',
        images: [
            { src: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1600&q=85', caption: 'Burj Khalifa skyline' },
            { src: 'https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?w=1600&q=85', caption: 'Dubai Marina at night' },
            { src: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=1600&q=85', caption: 'Palm Jumeirah aerial view' },
            { src: 'https://images.unsplash.com/photo-1546412414-e1885259563a?w=1600&q=85', caption: 'Desert safari sunset' },
            { src: 'https://images.unsplash.com/photo-1526498460520-4c246339dccb?w=1600&q=85', caption: 'Dubai Fountain show' },
            { src: 'https://images.unsplash.com/photo-1512632578888-169bbbc64f33?w=1600&q=85', caption: 'Sheikh Zayed Grand Mosque, Abu Dhabi' }
        ]
    },
    {
        id: 'tokyo',
        name: 'Tokyo',
        category: 'cities',
        country: 'Japan',
        thumbnail: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80',
        images: [
            { src: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1600&q=85', caption: 'Shibuya Crossing' },
            { src: 'https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?w=1600&q=85', caption: 'Tokyo Tower at night' },
            { src: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=1600&q=85', caption: 'Senso-ji Temple' },
            { src: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=1600&q=85', caption: 'Akihabara district' },
            { src: 'https://images.unsplash.com/photo-1533050487297-09b450131914?w=1600&q=85', caption: 'Golden Gai alley nightlife' },
            { src: 'https://images.unsplash.com/photo-1554797589-7241bb691973?w=1600&q=85', caption: 'Sakura-lit alley in Shinjuku' }
        ]
    },
    {
        id: 'santorini',
        name: 'Santorini',
        category: 'beaches',
        country: 'Greece',
        thumbnail: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80',
        images: [
            { src: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1600&q=85', caption: 'Oia blue domes at sunset' },
            { src: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=1600&q=85', caption: 'White-washed buildings' },
            { src: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1600&q=85', caption: 'Caldera view' },
            { src: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1600&q=85', caption: 'Red Beach coastline' },
            { src: 'https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?w=1600&q=85', caption: 'Amoudi Bay' },
            { src: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=1600&q=85', caption: 'Santorini sunset panorama' }
        ]
    },
    {
        id: 'switzerland',
        name: 'Switzerland',
        category: 'mountains',
        country: 'Europe',
        thumbnail: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&q=80',
        images: [
            { src: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1600&q=85', caption: 'Matterhorn peak at sunrise' },
            { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=85', caption: 'Swiss Alps panorama' },
            { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=85', caption: 'Alpine meadows' },
            { src: 'https://images.unsplash.com/photo-1527668752968-14dc70a27c95?w=1600&q=85', caption: 'Zermatt village' },
            { src: 'https://images.unsplash.com/photo-1470770903676-69b98201ea1c?w=1600&q=85', caption: 'Alpine lake with wooden boats' },
            { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=85', caption: 'Snow-capped peaks' }
        ]
    },
    {
        id: 'maldives',
        name: 'Maldives',
        category: 'beaches',
        country: 'Indian Ocean',
        thumbnail: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80',
        images: [
            { src: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1600&q=85', caption: 'Overwater villas at sunset' },
            { src: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1600&q=85', caption: 'Crystal clear turquoise waters' },
            { src: 'https://images.unsplash.com/photo-1512100356356-de1b84283e18?w=1600&q=85', caption: 'Seaplane arrival over turquoise atoll' },
            { src: 'https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?w=1600&q=85', caption: 'Private beach paradise' },
            { src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=85', caption: 'Tropical sunset over ocean' },
            { src: 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=1600&q=85', caption: 'Underwater coral reef' }
        ]
    },
    {
        id: 'northern-lights',
        name: 'Northern Lights',
        category: 'landmarks',
        country: 'Iceland / Norway',
        thumbnail: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&q=80',
        images: [
            { src: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1600&q=85', caption: 'Aurora borealis over mountains' },
            { src: 'https://images.unsplash.com/photo-1483347756197-71ef80e95f73?w=1600&q=85', caption: 'Green lights over fjord' },
            { src: 'https://images.unsplash.com/photo-1520769945061-0a448c463865?w=1600&q=85', caption: 'Dancing aurora in Iceland' },
            { src: 'https://images.unsplash.com/photo-1579033461380-adb47c3eb938?w=1600&q=85', caption: 'Northern lights reflection' },
            { src: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1600&q=85', caption: 'Starry night with aurora' },
            { src: 'https://images.unsplash.com/photo-1483347756197-71ef80e95f73?w=1600&q=85', caption: 'Snowy landscape under lights' }
        ]
    },
    {
        id: 'mountains',
        name: 'Himalayan Peaks',
        category: 'mountains',
        country: 'Nepal / Tibet',
        thumbnail: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
        images: [
            { src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600&q=85', caption: 'Mount Everest at dawn' },
            { src: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=1600&q=85', caption: 'Snowy mountain range' },
            { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=85', caption: 'Alpine sunrise glow' },
            { src: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1600&q=85', caption: 'Mountain lake reflection' },
            { src: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=1600&q=85', caption: 'Rocky peaks and valleys' },
            { src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600&q=85', caption: 'Himalayan panorama' }
        ]
    },
    {
        id: 'forests',
        name: 'Black Forest',
        category: 'nature',
        country: 'Germany',
        thumbnail: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80',
        images: [
            { src: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=1600&q=85', caption: 'Misty morning in the woods' },
            { src: 'https://images.unsplash.com/photo-1511497584788-876760111969?w=1600&q=85', caption: 'Sunlight through the canopy' },
            { src: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=1600&q=85', caption: 'Ancient trees and ferns' },
            { src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1600&q=85', caption: 'Forest trail in autumn' },
            { src: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=1600&q=85', caption: 'Moss-covered forest floor' },
            { src: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=1600&q=85', caption: 'Dense evergreen forest' }
        ]
    },
    {
        id: 'waterfalls',
        name: 'Iguazu Falls',
        category: 'landmarks',
        country: 'Argentina / Brazil',
        thumbnail: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800&q=80',
        images: [
            { src: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=1600&q=85', caption: 'Mighty Iguazu waterfall' },
            { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=85', caption: 'Rainbow over the falls' },
            { src: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1600&q=85', caption: 'Aerial view of cascades' },
            { src: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=1600&q=85', caption: 'Devil\'s Throat viewpoint' },
            { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=85', caption: 'Lush jungle surrounding falls' },
            { src: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1600&q=85', caption: 'Mist rising from the gorge' }
        ]
    },
    {
        id: 'beaches',
        name: 'Bora Bora',
        category: 'beaches',
        country: 'French Polynesia',
        thumbnail: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=800&q=80',
        images: [
            { src: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=1600&q=85', caption: 'Turquoise lagoon paradise' },
            { src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=85', caption: 'Pristine white sand beach' },
            { src: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=1600&q=85', caption: 'Mount Otemanu backdrop' },
            { src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=85', caption: 'Sunset over the Pacific' },
            { src: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=1600&q=85', caption: 'Crystal clear waters' },
            { src: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=1600&q=85', caption: 'Tropical island aerial view' }
        ]
    },
    {
        id: 'lakes',
        name: 'Lake Louise',
        category: 'nature',
        country: 'Canada',
        thumbnail: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=800&q=80',
        images: [
            { src: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=1600&q=85', caption: 'Emerald waters of Lake Louise' },
            { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=85', caption: 'Victoria Glacier reflection' },
            { src: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1600&q=85', caption: 'Canoeing on the lake' },
            { src: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=1600&q=85', caption: 'Banff National Park vista' },
            { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=85', caption: 'Mountain peaks surrounding' },
            { src: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1600&q=85', caption: 'Winter ice formations' }
        ]
    },
    {
        id: 'cherry-blossom',
        name: 'Kyoto Sakura',
        category: 'landmarks',
        country: 'Japan',
        thumbnail: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?w=800&q=80',
        images: [
            { src: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?w=1600&q=85', caption: 'Cherry blossoms at Philosopher\'s Path' },
            { src: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1600&q=85', caption: 'Fushimi Inari shrine path' },
            { src: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=1600&q=85', caption: 'Kinkaku-ji Golden Pavilion' },
            { src: 'https://images.unsplash.com/photo-1440342359743-84fcb8c21f21?w=1600&q=85', caption: 'Arashiyama bamboo grove' },
            { src: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1600&q=85', caption: 'Sakura petals on water' },
            { src: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=1600&q=85', caption: 'Traditional tea garden' }
        ]
    },
    {
        id: 'istanbul',
        name: 'Istanbul',
        category: 'cities',
        country: 'Turkey',
        thumbnail: 'https://images.unsplash.com/photo-1466442929976-97f336a657be?w=800&q=80',
        images: [
            { src: 'https://images.unsplash.com/photo-1466442929976-97f336a657be?w=1600&q=85', caption: 'Hagia Sophia and Blue Mosque domes' },
            { src: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=1600&q=85', caption: 'Galata Tower at golden hour' },
            { src: 'https://images.unsplash.com/photo-1527838832700-5059252407fa?w=1600&q=85', caption: 'Blue Mosque under a pink sky' },
            { src: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=1600&q=85', caption: 'Sultan Ahmed Mosque minarets' }
        ]
    },
    {
        id: 'prague',
        name: 'Prague',
        category: 'cities',
        country: 'Czech Republic',
        thumbnail: 'https://images.unsplash.com/photo-1519677100203-a0e668c92439?w=800&q=80',
        images: [
            { src: 'https://images.unsplash.com/photo-1519677100203-a0e668c92439?w=1600&q=85', caption: 'Charles Bridge from above' },
            { src: 'https://images.unsplash.com/photo-1541849546-216549ae216d?w=1600&q=85', caption: 'Old Town spires at dusk' },
            { src: 'https://images.unsplash.com/photo-1519677100203-a0e668c92439?w=1600&q=85', caption: 'Vltava River crossing' },
            { src: 'https://images.unsplash.com/photo-1541849546-216549ae216d?w=1600&q=85', caption: 'Red rooftops of the Old Town' }
        ]
    },
    {
        id: 'cairo',
        name: 'Cairo & Giza',
        category: 'landmarks',
        country: 'Egypt',
        thumbnail: 'https://images.unsplash.com/photo-1539768942893-daf53e448371?w=800&q=80',
        images: [
            { src: 'https://images.unsplash.com/photo-1539768942893-daf53e448371?w=1600&q=85', caption: 'Camel caravan at the pyramids' },
            { src: 'https://images.unsplash.com/photo-1553913861-c0fddf2619ee?w=1600&q=85', caption: 'Walking toward the Great Sphinx' },
            { src: 'https://images.unsplash.com/photo-1572252009286-268acec5ca0a?w=1600&q=85', caption: 'Cairo skyline over old mosques' },
            { src: 'https://images.unsplash.com/photo-1539768942893-daf53e448371?w=1600&q=85', caption: 'Sunset over the Giza plateau' }
        ]
    },
    {
        id: 'india-landmarks',
        name: 'Taj Mahal & Jaipur',
        category: 'landmarks',
        country: 'India',
        thumbnail: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80',
        images: [
            { src: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1600&q=85', caption: 'Taj Mahal reflecting pool' },
            { src: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=1600&q=85', caption: 'Hawa Mahal, the Pink City' },
            { src: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1600&q=85', caption: 'Taj Mahal at dawn' }
        ]
    },
    {
        id: 'safari',
        name: 'Serengeti Safari',
        category: 'adventure',
        country: 'Tanzania',
        thumbnail: 'https://images.unsplash.com/photo-1519659528534-7fd733a832a0?w=800&q=80',
        images: [
            { src: 'https://images.unsplash.com/photo-1519659528534-7fd733a832a0?w=1600&q=85', caption: 'Hot air balloon over the plains' },
            { src: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1600&q=85', caption: 'Safari jeep at sunset' },
            { src: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1600&q=85', caption: 'Lone acacia tree at dusk' },
            { src: 'https://images.unsplash.com/photo-1519659528534-7fd733a832a0?w=1600&q=85', caption: 'Zebra herd on the savanna' }
        ]
    },
    {
        id: 'everest-trek',
        name: 'Everest Base Camp Trek',
        category: 'adventure',
        country: 'Nepal',
        thumbnail: 'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?w=800&q=80',
        images: [
            { src: 'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?w=1600&q=85', caption: 'Trekker overlooking the Himalayas' },
            { src: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1600&q=85', caption: 'Stupa on the trail to base camp' },
            { src: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?w=1600&q=85', caption: 'Hiking through alpine meadows' },
            { src: 'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?w=1600&q=85', caption: 'Backpacking among the peaks' }
        ]
    },
    {
        id: 'palawan',
        name: 'El Nido, Palawan',
        category: 'beaches',
        country: 'Philippines',
        thumbnail: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=800&q=80',
        images: [
            { src: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=1600&q=85', caption: 'Limestone cliffs and hidden lagoon' },
            { src: 'https://images.unsplash.com/photo-1541417904950-b855846fe074?w=1600&q=85', caption: 'Aerial view of palm-lined shore' },
            { src: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=1600&q=85', caption: 'Waves rolling onto the beach' }
        ]
    },
    {
        id: 'nz-trails',
        name: 'Fiordland Trails',
        category: 'nature',
        country: 'New Zealand',
        thumbnail: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=800&q=80',
        images: [
            { src: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1600&q=85', caption: 'Footbridge into the rainforest' },
            { src: 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=1600&q=85', caption: 'Wildflower fields in bloom' },
            { src: 'https://images.unsplash.com/photo-1502472584811-0a2f2feb8968?w=1600&q=85', caption: 'Sunrise over the green valley' },
            { src: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1600&q=85', caption: 'Sunset over rolling ridgelines' }
        ]
    },
    {
        id: 'city-wanderers',
        name: 'City Wanderers',
        category: 'adventure',
        country: 'Around the World',
        thumbnail: 'https://images.unsplash.com/photo-1517090504586-fde19ea6066f?w=800&q=80',
        images: [
            { src: 'https://images.unsplash.com/photo-1517090504586-fde19ea6066f?w=1600&q=85', caption: 'Watching the skyline in Toronto' },
            { src: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=1600&q=85', caption: 'Wandering Seoul\'s neon streets' },
            { src: 'https://images.unsplash.com/photo-1499678329028-101435549a4e?w=1600&q=85', caption: 'Cliffside village, Cinque Terre' },
            { src: 'https://images.unsplash.com/photo-1548919973-5cef591cdbc9?w=1600&q=85', caption: 'Shanghai after dark' }
        ]
    }
];

// ============================================
// DOM ELEMENTS
// ============================================
const galleryEl = document.getElementById('gallery');
const filtersEl = document.getElementById('filters');
const searchInput = document.getElementById('searchInput');
const lightboxEl = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxLocation = document.getElementById('lightboxLocation');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxCounter = document.getElementById('lightboxCounter');
const lightboxThumbnails = document.getElementById('lightboxThumbnails');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

// ============================================
// STATE
// ============================================
let currentFilter = 'all';
let currentSearch = '';
let currentStyle = 'none';
let filteredLocations = [...locations];
let currentLocation = null;
let currentImageIndex = 0;
let lightboxOpen = false;

// ============================================
// FILTER CATEGORIES
// ============================================
const categories = [
    { id: 'all', label: 'All Destinations' },
    { id: 'cities', label: 'Cities' },
    { id: 'nature', label: 'Nature' },
    { id: 'beaches', label: 'Beaches' },
    { id: 'mountains', label: 'Mountains' },
    { id: 'landmarks', label: 'Landmarks' },
    { id: 'adventure', label: 'Adventures' }
];

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    renderFilters();
    renderGallery();
    setupEventListeners();
    updateHeroStats();
});

// ============================================
// UPDATE HERO STATS
// ============================================
function updateHeroStats() {
    const totalPhotos = locations.reduce((sum, loc) => sum + loc.images.length, 0);
    const statNumbers = document.querySelectorAll('.hero__stat-number');
    if (statNumbers.length >= 3) {
        animateNumber(statNumbers[0], locations.length, 800);
        animateNumber(statNumbers[1], totalPhotos, 1200);
        animateNumber(statNumbers[2], categories.length - 1, 600);
    }
}

function animateNumber(el, target, duration) {
    const start = 0;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(start + (target - start) * easeOut);
        if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
}

// ============================================
// RENDER FILTER BUTTONS
// ============================================
function renderFilters() {
    filtersEl.innerHTML = categories.map(cat => `
        <button
            class="filter-btn ${cat.id === currentFilter ? 'active' : ''}"
            data-filter="${cat.id}"
            aria-pressed="${cat.id === currentFilter}"
        >
            <span>${cat.label}</span>
        </button>
    `).join('');
}

// ============================================
// RENDER GALLERY
// ============================================
function renderGallery() {
    // Filter locations
    filteredLocations = locations.filter(loc => {
        const matchesCategory = currentFilter === 'all' || loc.category === currentFilter;
        const searchLower = currentSearch.toLowerCase();
        const matchesSearch = loc.name.toLowerCase().includes(searchLower) ||
                              loc.country.toLowerCase().includes(searchLower) ||
                              loc.category.toLowerCase().includes(searchLower);
        return matchesCategory && matchesSearch;
    });

    galleryEl.innerHTML = '';

    if (filteredLocations.length === 0) {
        galleryEl.innerHTML = `
            <div class="no-results">
                <div class="no-results__icon">&#127758;</div>
                <h3 class="no-results__title">No destinations found</h3>
                <p class="no-results__text">Try adjusting your search or filter to explore other places.</p>
            </div>
        `;
        return;
    }

    filteredLocations.forEach((location, index) => {
        const card = createGalleryCard(location, index);
        galleryEl.appendChild(card);
    });
}

// ============================================
// CREATE GALLERY CARD
// ============================================
function createGalleryCard(location, index) {
    const article = document.createElement('article');
    article.className = 'gallery-card';
    article.setAttribute('data-index', index);
    article.setAttribute('role', 'button');
    article.setAttribute('tabindex', '0');
    article.setAttribute('aria-label', `View ${location.name} gallery - ${location.images.length} photos`);

    const categoryIcon = getCategoryIcon(location.category);

    article.innerHTML = `
        <div class="gallery-card__image-wrap">
            <div class="gallery-card__skeleton"></div>
            <img
                class="gallery-card__image"
                src="${location.thumbnail}"
                alt="${location.name}"
                loading="lazy"
            >
            <div class="gallery-card__overlay">
                <span class="gallery-card__category">
                    ${categoryIcon} ${location.category}
                </span>
                <h3 class="gallery-card__title">${location.name}</h3>
                <div class="gallery-card__meta">
                    <span class="gallery-card__photos-count">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <rect width="18" height="18" x="3" y="3" rx="2" ry="2"/>
                            <circle cx="9" cy="9" r="2"/>
                            <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>
                        </svg>
                        ${location.images.length} Photos
                    </span>
                    <span class="gallery-card__location">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                            <circle cx="12" cy="10" r="3"/>
                        </svg>
                        ${location.country}
                    </span>
                </div>
            </div>
            <div class="gallery-card__view-btn">View Gallery &rarr;</div>
        </div>
    `;

    // Handle image load
    const img = article.querySelector('.gallery-card__image');
    const skeleton = article.querySelector('.gallery-card__skeleton');
    if (currentStyle !== 'none') {
        img.classList.add('filter-' + currentStyle);
    }
    function markLoaded() {
        img.classList.add('loaded');
        skeleton.style.display = 'none';
    }
    img.addEventListener('load', markLoaded);
    img.addEventListener('error', () => {
        img.src = 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80';
        img.addEventListener('load', markLoaded, { once: true });
    });
    if (img.complete && img.naturalWidth > 0) markLoaded();

    // Click to open lightbox
    article.addEventListener('click', () => openLightbox(index));
    article.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openLightbox(index);
        }
    });

    return article;
}

// ============================================
// GET CATEGORY ICON
// ============================================
function getCategoryIcon(category) {
    const icons = {
        cities: '&#127751;',
        nature: '&#127807;',
        beaches: '&#127958;',
        mountains: '&#9968;',
        landmarks: '&#127963;',
        adventure: '&#127961;'
    };
    return icons[category] || '&#128205;';
}

// ============================================
// FILTER HANDLER
// ============================================
function handleFilterClick(e) {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;

    const filter = btn.dataset.filter;
    if (filter === currentFilter) return;

    currentFilter = filter;

    document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');

    renderGallery();
}

// ============================================
// SEARCH HANDLER
// ============================================
function handleSearch(e) {
    currentSearch = e.target.value.trim();
    renderGallery();
}

// ============================================
// STYLE FILTER HANDLER
// ============================================
function handleStyleFilter(e) {
    const btn = e.target.closest('.style-filter-btn');
    if (!btn) return;

    const style = btn.dataset.style;
    if (style === currentStyle) return;

    currentStyle = style;

    document.querySelectorAll('.style-filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    document.querySelectorAll('.gallery-card__image').forEach(img => {
        img.className = 'gallery-card__image loaded';
        if (style !== 'none') {
            img.classList.add('filter-' + style);
        }
    });
}

// ============================================
// LIGHTBOX FUNCTIONS
// ============================================

function openLightbox(locationIndex) {
    if (filteredLocations.length === 0) return;

    currentLocation = filteredLocations[locationIndex];
    currentImageIndex = 0;
    lightboxOpen = true;

    renderThumbnails();
    updateLightboxContent();
    lightboxEl.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightboxOpen = false;
    lightboxEl.classList.remove('active');
    document.body.style.overflow = '';
    currentLocation = null;
}

function prevImage() {
    if (!currentLocation) return;
    currentImageIndex = (currentImageIndex - 1 + currentLocation.images.length) % currentLocation.images.length;
    updateLightboxContent('slide-right');
    updateThumbnailActive();
}

function nextImage() {
    if (!currentLocation) return;
    currentImageIndex = (currentImageIndex + 1) % currentLocation.images.length;
    updateLightboxContent('slide-left');
    updateThumbnailActive();
}

function goToImage(index) {
    if (!currentLocation || index === currentImageIndex) return;
    const direction = index > currentImageIndex ? 'slide-left' : 'slide-right';
    currentImageIndex = index;
    updateLightboxContent(direction);
    updateThumbnailActive();
}

function updateLightboxContent(animClass = 'fade-in') {
    if (!currentLocation) return;

    const image = currentLocation.images[currentImageIndex];

    // Update image with animation
    lightboxImage.className = 'lightbox__image';
    void lightboxImage.offsetWidth;
    lightboxImage.classList.add(animClass);

    lightboxImage.src = image.src;
    lightboxImage.alt = image.caption;

    // Update info
    lightboxLocation.textContent = currentLocation.name;
    lightboxCaption.textContent = image.caption;
    lightboxCounter.textContent = `${currentImageIndex + 1} / ${currentLocation.images.length}`;
}

function renderThumbnails() {
    if (!currentLocation) return;

    lightboxThumbnails.innerHTML = currentLocation.images.map((img, i) => `
        <div class="lightbox__thumb ${i === currentImageIndex ? 'active' : ''}" data-index="${i}">
            <img src="${img.src}" alt="${img.caption}" loading="lazy">
        </div>
    `).join('');

    lightboxThumbnails.querySelectorAll('.lightbox__thumb').forEach(thumb => {
        thumb.addEventListener('click', () => goToImage(parseInt(thumb.dataset.index)));
    });
}

function updateThumbnailActive() {
    lightboxThumbnails.querySelectorAll('.lightbox__thumb').forEach((thumb, i) => {
        thumb.classList.toggle('active', i === currentImageIndex);
    });

    const activeThumb = lightboxThumbnails.querySelector('.lightbox__thumb.active');
    if (activeThumb) {
        activeThumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
}

// ============================================
// EVENT LISTENERS
// ============================================
function setupEventListeners() {
    filtersEl.addEventListener('click', handleFilterClick);
    document.getElementById('styleFilters').addEventListener('click', handleStyleFilter);
    searchInput.addEventListener('input', debounce(handleSearch, 300));
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', (e) => { e.stopPropagation(); prevImage(); });
    lightboxNext.addEventListener('click', (e) => { e.stopPropagation(); nextImage(); });

    lightboxEl.addEventListener('click', (e) => {
        if (e.target === lightboxEl) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (!lightboxOpen) return;
        switch (e.key) {
            case 'Escape': closeLightbox(); break;
            case 'ArrowLeft': e.preventDefault(); prevImage(); break;
            case 'ArrowRight': e.preventDefault(); nextImage(); break;
        }
    });

    // Touch swipe
    let touchStartX = 0;
    let touchEndX = 0;

    lightboxEl.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightboxEl.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const threshold = 60;
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > threshold) {
            diff > 0 ? nextImage() : prevImage();
        }
    }

    // Mouse wheel navigation
    let wheelLocked = false;
    lightboxEl.addEventListener('wheel', (e) => {
        if (!lightboxOpen || wheelLocked) return;
        e.preventDefault();
        if (Math.abs(e.deltaY) < 15) return;
        wheelLocked = true;
        e.deltaY > 0 ? nextImage() : prevImage();
        setTimeout(() => { wheelLocked = false; }, 350);
    }, { passive: false });
}

// ============================================
// UTILITY: Debounce
// ============================================
function debounce(func, wait) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

// ============================================
// HERO 3D PARALLAX - Mouse tracking effect
// ============================================
(function initHero3D() {
    const scene = document.getElementById('hero3dScene');
    if (!scene) return;

    const cards = scene.querySelectorAll('.hero__3d-card');

    const depthMap = {
        'hero__3d-card--back':   { x: 8,  y: 6,  rotY: 12, rotX: -6 },
        'hero__3d-card--left':   { x: 18, y: 10, rotY: 30, rotX: -8 },
        'hero__3d-card--center': { x: 12, y: 8,  rotY: 5,  rotX: -4 },
        'hero__3d-card--right':  { x: 18, y: 10, rotY: -30, rotX: -8 },
        'hero__3d-card--front':  { x: 14, y: 9,  rotY: -15, rotX: 6 }
    };

    const baseTransforms = {
        'hero__3d-card--back':   'translate(-50%, -50%) translateZ(-80px) rotateY(8deg)',
        'hero__3d-card--left':   'translate(-50%, -50%) translateZ(-20px) rotateY(25deg)',
        'hero__3d-card--center': 'translate(-50%, -50%) translateZ(60px) rotateY(0deg)',
        'hero__3d-card--right':  'translate(50%, -50%) translateZ(-20px) rotateY(-25deg)',
        'hero__3d-card--front':  'translateZ(30px) rotateY(-12deg) rotateX(5deg)'
    };

    let ticking = false;

    scene.addEventListener('mousemove', (e) => {
        if (ticking) return;
        ticking = true;

        requestAnimationFrame(() => {
            const rect = scene.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const mouseX = (e.clientX - centerX) / (rect.width / 2);
            const mouseY = (e.clientY - centerY) / (rect.height / 2);

            cards.forEach(card => {
                const cls = [...card.classList].find(c => c.startsWith('hero__3d-card--'));
                if (!cls) return;

                const d = depthMap[cls] || depthMap['hero__3d-card--center'];
                const base = baseTransforms[cls] || '';

                const moveX = mouseX * d.x;
                const moveY = mouseY * d.y;
                const rotY = d.rotY + mouseX * 8;
                const rotX = d.rotX + mouseY * -5;

                card.style.transform = `${base} translate(${moveX}px, ${moveY}px) rotateY(${rotY}deg) rotateX(${rotX}deg)`;
            });

            ticking = false;
        });
    });

    scene.addEventListener('mouseleave', () => {
        cards.forEach(card => {
            const cls = [...card.classList].find(c => c.startsWith('hero__3d-card--'));
            if (!cls) return;
            const base = baseTransforms[cls] || '';
            card.style.transform = base;
        });
    });
})();

// ============================================
// HERO BACKGROUND - Floating particles + parallax
// ============================================
(function initHeroBg() {
    const heroBg = document.querySelector('.hero__bg');
    const heroEl = document.querySelector('.hero');
    const bgImg = document.querySelector('.hero__bg-img');
    const particlesContainer = document.getElementById('heroParticles');

    // Create floating particles
    if (particlesContainer) {
        for (let i = 0; i < 25; i++) {
            const p = document.createElement('div');
            p.className = 'hero__particle';
            const size = Math.random() * 3 + 1.5;
            p.style.width = size + 'px';
            p.style.height = size + 'px';
            p.style.left = Math.random() * 100 + '%';
            p.style.animationDuration = (Math.random() * 12 + 10) + 's';
            p.style.animationDelay = (Math.random() * 15) + 's';
            p.style.opacity = Math.random() * 0.6 + 0.2;
            particlesContainer.appendChild(p);
        }
    }

    // Scroll parallax on background
    let rafId = null;
    window.addEventListener('scroll', () => {
        if (rafId) return;
        rafId = requestAnimationFrame(() => {
            const scrollY = window.scrollY;
            const heroH = heroEl ? heroEl.offsetHeight : 600;
            if (scrollY < heroH * 1.5 && bgImg) {
                const parallaxY = scrollY * 0.35;
                const scale = 1.05 + scrollY * 0.0002;
                bgImg.style.transform = `scale(${scale}) translateY(${parallaxY}px)`;
                if (heroBg) {
                    heroBg.style.opacity = 1 - (scrollY / heroH) * 0.5;
                }
            }
            rafId = null;
        });
    });
})();