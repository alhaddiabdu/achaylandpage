// Video Modal Script
const playBtn = document.getElementById('playIntroBtn');
const modal = document.getElementById('videoModal');
const closeBtn = document.getElementById('closeModal');
const video = document.getElementById('introVideo');

playBtn.addEventListener('click', () => {
    modal.classList.add('active');
    video.play();
});

closeBtn.addEventListener('click', () => {
    modal.classList.remove('active');
    video.pause();
    video.currentTime = 0;
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
        video.pause();
        video.currentTime = 0;
    }
});

// Menu System
const categoryMeta = {
    breakfast_meals: { name: 'وجبات الفطور', icon: '🍳' },
    combo_offers: { name: 'عروض', icon: '🎁' },
    manakish: { name: 'المناقيش', icon: '🫓' },
    desserts: { name: 'الحلى', icon: '🍰' },
    samosas_and_snacks: { name: 'السمبوسة', icon: '🥟' },
    tea: { name: 'الشاي', icon: '🍵' },
    coffee: { name: 'القهوة', icon: '☕' },
    cold_drinks: { name: 'المشروبات الباردة', icon: '🧊' },
    nuts_and_cake: { name: 'المكسرات', icon: '🥜' }
};

const categoryOrder = [
    'breakfast_meals',
    'combo_offers',
    'manakish',
    'desserts',
    'samosas_and_snacks',
    'tea',
    'coffee',
    'cold_drinks',
    'nuts_and_cake'
];

let menuData = {
  "breakfast_meals":
   [
    {
      "name": "كبده",
      "name_en": "Liver",
      "calories": 720,
      "price": 22.00,
      "image": "assets/menu/cbdah.jpg"
    },
     {
      "name": "مقلقل دجاج اچاي",
      "name_en": "Chicken Maqlaqa with Tea",
      "calories": 375,
      "price": 15.00,
       "image": "assets/menu/mogalgal.png"
         },
    {
      "name": "فول اچاي",
      "name_en": "Foul with Tea",
      "calories": 130,
      "price": 10.00,
        "image": "assets/menu/phol.jpg"
    },
    {
      "name": "شكشوكة اچاي",
      "name_en": "Shakshuka with Tea",
      "calories": 173,
      "price": 13.00,
        "image": "assets/menu/shahok.jpg"
    },
    {
      "name": "حلوم",
      "name_en": "Halloum",
      "calories": 560,
      "price": 20.00,
      
        "image": "assets/menu/halom.jpg"
        
    },
   
    // {
    //   "name": "صحن حمص",
    //   "name_en": "Hummus Plate",
    //   "calories": 364,
    //   "price": 13.00,
    //      "image": "assets/menu/homos.jpg"
     
    // },
    {
      "name": "صحن فلافل",
      "name_en": "Falafel Plate",
      "calories": 342,
      "price": 20.00,
        "image": "assets/menu/phlaphil.jpg"
    },
    {
      "name": "بيض تركي",
      "name_en": "Turkish Eggs",
      "calories": 380,
      "price": 18.00,
      "image": "assets/menu/turkeyegs.png"
      
    },
    {
      "name": "صحن طحينية",
      "name_en": "Tahini Plate",
      "calories": 190,
      "price": 6.00,
      "image": "assets/menu/TahiniPlate.png"
    },
    {
      "name": "صحن مخلل",
      "name_en": "Pickles Plate",
      "calories": 14,
      "price": 5.00,
       "image": "assets/menu/PicklesPlate.png"
    },
    {
      "name": "صحن عسل",
      "name_en": "Honey Plate",
      "calories": 63,
      "price": 6.00,
       "image": "assets/menu/HoneyPlate.png"
    },
    {
      "name": "صحن قشطة",
      "name_en": "Qishta Plate",
      "calories": 165,
      "price": 6.00,
     "image": "assets/menu/QishtaPlate.png"
    },
    {
      "name": "صحن زيتون",
      "name_en": "Olives Plate",
      "calories": 85,
      "price": 9.00,
       "image": "assets/menu/OlivesPlate.png"
    },
    {
      "name": "صحن جبن سائل",
      "name_en": "Cream Cheese Plate",
      "calories": 220,
      "price": 5.00,
        "image": "assets/menu/CreamCheesePlate.png"
    }
  ],
  "combo_offers":
   [
    {
      "name": "وجبة فطور كبيرة محلي",
      "name_en": "Large Local Breakfast Meal",
      "description": "تتكون الوجبة من : ابريق شاي او كرك - مقلقل دجاج - فول - شكشوكة - قشطة - طحينية - عسل - زيتون - جبن سائل - مخلل - خبز",
      "description_en": "Meal includes: Tea or Karak pot - Chicken Maqlaqa - Foul - Shakshuka - Qishta - Tahini - Honey - Olives - Cream Cheese - Pickles - Bread",
      "calories": 1375,
      "price": 75.00,
       "image": "assets/menu/LargeLocalBreakfast.png"
    },
    {
      "name": "بوكس فطور سفري",
      "name_en": "Travel Breakfast Box",
      "description": "تتكون الوجبة من : بوكس 1لتر شاي او كرك - مقلقل دجاج - فول - شكشوكة - قشطة - طحينية - عسل - زيتون - جبن سائل - مخلل - خبز",
      "description_en": "Meal includes: 1L Tea or Karak box - Chicken Maqlaqa - Foul - Shakshuka - Qishta - Tahini - Honey - Olives - Cream Cheese - Pickles - Bread",
      "calories": 1375,
      "price": 85.00,
       "image": "assets/menu/TravelBreakfastBox.png"
    },
    {
      "name": "وجبة فطور نواشف",
      "name_en": "Dry Breakfast Meal",
      "description": "تتكون الوجبة من : ابريق شاي  - قشطة - طحينية - عسل - زيتون - جبن سائل - مخلل - خبز",
      "description_en": "Meal includes: Tea pot - Qishta - Tahini - Honey - Olives - Cream Cheese - Pickles - Bread",
      "calories": 865,
      "price": 55.00,
       "image": "assets/menu/DryBreakfastea.png"
    }
  ],

  "manakish": [
    {
      "name": "فطيرة الباذنجان",
      "name_en": "Eggplant Pie",
      "calories": 280,
      "price": 13.00,
      "image": "assets/menu/EggplantPie.png"
      
    },
    {
      "name": "فطيرة الزهرة",
      "name_en": "Cauliflower Pie",
      "calories": 270,
      "price": 13.00,
       "image": "assets/menu/Cauliflower.png"
    },
    {
      "name": "فطيرة زعتر",
      "name_en": "Zaatar Pie",
      "calories": 194,
      "price": 13.00,
       "image": "assets/menu/ZaatarPie.png"

    },
    {
      "name": "فطيرة بيبروني",
      "name_en": "Pepperoni Pie",
      "calories": 345,
      "price": 14.00,
       "image": "assets/menu/ChickenCheese.png"
    },
    {
      "name": "فطيرة دجاج جبن",
      "name_en": "Chicken Cheese Pie",
      "calories": 430,
      "price": 14.00,
       "image": "assets/menu/PepperoniPie.png"
    },
    {
      "name": "فطيرة دجاج التكا الهندي",
      "name_en": "Indian Tikka Chicken Pie",
      "calories": 430,
      "price": 15.00,
       "image": "assets/menu/IndianChicken.png"
    },
    {
      "name": "فطيرة دجاج ترافل",
      "name_en": "Truffle Chicken Pie",
      "calories": 435,
      "price": 15.00
       ,"image": "assets/menu/Truffle.png"
    },
    {
      "name": "فطيرة جبن عكاوي",
      "name_en": "Akkawi Cheese Pie",
      "calories": 170,
      "price": 13.00
         ,"image": "assets/menu/Akkawi.png"
    },
    {
      "name": "فطيرة تونة سبايسي",
      "name_en": "Spicy Tuna Pie",
      "calories": 220,
      "price": 13.00
         ,"image": "assets/menu/Spicy.png"
    },
    {
      "name": "فطيرة موزاريلا",
      "name_en": "Mozzarella Pie",
      "calories": 224,
      "price": 15.00
         ,"image": "assets/menu/Mozzarella.png"
    },
    {
      "name": "فطيرة لبنة",
      "name_en": "Labneh Pie",
      "calories": 200,
      "price": 11.00
         ,"image": "assets/menu/Labneh.png"
    },
    {
      "name": "فطيرة جبن سائل",
      "name_en": "Cream Cheese Pie",
      "calories": 220,
      "price": 11.00
         ,"image": "assets/menu/Cream.png"
    },
    {
      "name": "فطيرة جبن وطحينية",
      "name_en": "Cheese and Tahini Pie",
      "calories": 220,
      "price": 11.00
         ,"image": "assets/menu/EggplantPie.png"
    },
    {
      "name": "فطيرة بيض وجبن",
      "name_en": "Egg and Cheese Pie",
      "calories": 270,
      "price": 12.00
         ,"image": "assets/menu/EggandCheese.png"
    },
    {
      "name": "فطيرة جبن قشقوان",
      "name_en": "Kashkaval Cheese Pie",
      "calories": 289,
      "price": 13.00
         ,"image": "assets/menu/Kashkaval.png"
    },
    {
      "name": "فطيرة سبانخ",
      "name_en": "Spinach Pie",
      "calories": 190,
      "price": 14.00
         ,"image": "assets/menu/SpinachPie2.png"
    },
    {
      "name": "فطيرة فلافل",
      "name_en": "Falafel Falafel",
      "calories": 225,
      "price": 14.00
       ,"image": "assets/menu/Falafel.png"
    }
  ],
  "desserts": [
    {
      "name": "خلية نحل سمسم",
      "name_en": "Sesame Honeycomb",
      "size": "كبير",
      "size_en": "Large",
      "calories": 300,
      "price": 25.00
        ,"image": "assets/menu/SesameHoneycomb.png"
    },
    {
      "name": "خلية نحل سمسم",
      "name_en": "Sesame Honeycomb",
      "size": "صغير",
      "size_en": "Small",
      "calories": 90,
      "price": 8.00
       ,"image": "assets/menu/SesameHoneycomb2.png"
    },
    {
      "name": "خلية نحل كنافة",
      "name_en": "Kunafa Honeycomb",
      "size": "كبير",
      "size_en": "Large",
      "calories": 325,
      "price": 28.00
       ,"image": "assets/menu/KunafaHoneycomb.png"
    },
    {
      "name": "خلية نحل كنافة",
      "name_en": "Kunafa Honeycomb",
      "size": "صغير",
      "size_en": "Small",
      "calories": 130,
      "price": 10.00
       ,"image": "assets/menu/KunafaHoneycomb2.png"
    },
    {
      "name": "خلية نحل بيكان",
      "name_en": "Pecan Honeycomb",
      "size": "كبير",
      "size_en": "Large",
      "calories": 300,
      "price": 25.00
       ,"image": "assets/menu/PecanHoneycomb.png"
    },
    {
      "name": "خلية نحل بيكان",
      "name_en": "Pecan Honeycomb",
      "size": "صغير",
      "size_en": "Small",
      "calories": 90,
      "price": 8.00
       ,"image": "assets/menu/PecanHoneycomb2.png"
    },
    {
      "name": "لقيمات جبن",
      "name_en": "Cheese Luqaimat",
      "calories": 252,
      "price": 25.00
       ,"image": "assets/menu/CheeseLuqaimat.png"
    },
    {
      "name": "اصابع جبن",
      "name_en": "Cheese Fingers",
      "calories": 260,
      "price": 15.00
       ,"image": "assets/menu/CheeseFingers.png"
    },
    {
      "name": "كنافة اچاي",
      "name_en": "Kunafa with Tea",
      "calories": 395,
      "price": 15.00
       ,"image": "assets/menu/KunafawithTea.png"
    }
  ],


  "samosas_and_snacks": [
    {
      "name": "سمبوسة دجاج",
      "name_en": "Chicken Samosa",
      "quantity": "10 حبات",
      "quantity_en": "10 pieces",
      "calories": 640,
      "price": 20.00,
       "image": "assets/menu/ChickenSamosa.png"
    },
    {
      "name": "سمبوسة جبن",
      "name_en": "Cheese Samosa",
      "size": "كبير",
      "size_en": "Large",
      "calories": 565,
      "price": 20.00,
      "image": "assets/menu/CheeseSamosa2.png"
    },
    {
      "name": "سمبوسة مشكل",
      "name_en": "Mixed Samosa",
      "description": "مشكل دجاج وجبن",
      "description_en": "Mixed chicken and cheese",
      "calories": 570,
      "price": 20.00,
      "image": "assets/menu/MixedSamosa.png"
    },
    {
      "name": "سمبوسة جبن المالح",
      "name_en": "Salty Cheese Samosa",
      "calories": 595,
      "price": 20.00,
      "image": "assets/menu/SaltyChickenSamosa.png"
    },
    {
      "name": "مسخن دجاج",
      "name_en": "Chicken Musakhan",
      "calories": 336,
      "price": 22.00,
      "image": "assets/menu/ChickenMusakhan.png"
    },
    {
      "name": "سمبوسة دجاج بالفرن",
      "name_en": "Baked Chicken Samosa",
      "quantity": "10 حبات",
      "quantity_en": "10 pieces",
      "calories": 620,
      "price": 20.00,
      "image": "assets/menu/BakedChickenSamosa.png"
    },
    {
      "name": "سمبوسة جبن بالفرن",
      "name_en": "Baked Cheese Samosa",
      "quantity": "10 حبات",
      "quantity_en": "10 pieces",
      "calories": 540,
      "price": 20.00,
      "image": "assets/menu/CheeseBaked.png"
    },
    {
      "name": "سمبوسة جبن مالح بالفرن",
      "name_en": "Baked Salty Cheese Samosa",
      "quantity": "10 حبات",
      "quantity_en": "10 pieces",
      "calories": 575,
      "price": 20.00,
      "image": "assets/menu/CheeseBaked.png"
    }
  ],

  "tea": [
    {
      "name": "شاي أحمر إبريق",
      "name_en": "Red Tea Pot",
      "calories": 165,
      "price": 24.00
      ,"image": "assets/menu/RedTeaPot.png"
    },
    {
      "name": "شاي أحمر زجاج",
      "name_en": "Red Tea Glass",
      "size": "كبير",
      "size_en": "Large",
      "calories": 55,
      "price": 10.00,
      "image": "assets/menu/RedTeaGlass.png"
    },
    {
      "name": "شاي احمر ورق",
      "name_en": "Red Tea Paper Cup",
      "size": "كبير",
      "size_en": "Large",
      "calories": 68,
      "price": 8.00
      ,"image": "assets/menu/RedTeaPaperCup.png"
    },
    {
      "name": "شاي أحمر ورق",
      "name_en": "Red Tea Paper Cup",
      "size": "صغير",
      "size_en": "Small",
      "calories": 44,
      "price": 6.00
      ,"image": "assets/menu/RedTeaPaperCup2.png"
    },
    {
      "name": "كرك إبريق",
      "name_en": "Karak Tea Pot",
      "calories": 290,
      "price": 24.00
      ,"image": "assets/menu/KarakTeaPot.png"
    },
    {
      "name": "كرك زجاج",
      "name_en": "Karak Tea Glass",
      "size": "كبير",
      "size_en": "Large",
      "calories": 100,
      "price": 10.00
      ,"image": "assets/menu/KarakTeaGlass4.png"
    },
    {
      "name": "كرك ورق",
      "name_en": "Karak Tea Paper Cup",
      "size": "كبير",
      "size_en": "Large",
      "calories": 95,
      "price": 8.00
      ,"image": "assets/menu/KarakTeaGlass5.png"
    },
    {
      "name": "كرك ورق",
      "name_en": "Karak Tea Paper Cup",
      "size": "صغير",
      "size_en": "Small",
      "calories": 75,
      "price": 6.00
      ,"image": "assets/menu/KarakTeaGlass6.png"
    },
    {
      "name": "نعناع إبريق",
      "name_en": "Mint Tea Pot",
      "calories": 160,
      "price": 24.00
      ,"image": "assets/menu/MintTeaPot.png"
    },
    {
      "name": "نعناع زجاج",
      "name_en": "Mint Tea Glass",
      "size": "كبير",
      "size_en": "Large",
      "calories": 52,
      "price": 10.00
      ,"image": "assets/menu/MintTeaclass.png"
    },
    {
      "name": "نعناع ورق",
      "name_en": "Mint Tea Paper Cup",
      "size": "كبير",
      "size_en": "Large",
      "calories": 65,
      "price": 8.00,
      "image": "assets/menu/MintTeaPaperCup.png"
    },
    {
      "name": "نعناع ورق",
      "name_en": "Mint Tea Paper Cup",
      "size": "صغير",
      "size_en": "Small",
      "calories": 40,
      "price": 6.00,
      "image": "assets/menu/ChickenSamoss.png"
    },
    {
      "name": "زنجبيل إبريق",
      "name_en": "Ginger Tea Pot",
      "calories": 160,
      "price": 24.00,
      "image": "assets/menu/GingerTeaPot.png"
    },
    {
      "name": "زنجبيل زجاج",
      "name_en": "Ginger Tea Glass",
      "size": "كبير",
      "size_en": "Large",
      "calories": 52,
      "price": 10.00,
      "image": "assets/menu/GingerTeaGlass.png"
    },
    {
      "name": "زنجبيل ورق",
      "name_en": "Ginger Tea Paper Cup",
      "size": "كبير",
      "size_en": "Large",
      "calories": 66,
      "price": 8.00,
      "image": "assets/menu/GingerTeaPaperCup.png"
    },
    {
      "name": "زنجبيل ورق",
      "name_en": "Ginger Tea Paper Cup",
      "size": "صغير",
      "size_en": "Small",
      "calories": 40,
      "price": 6.00,
      "image": "assets/menu/GingerTeaPaperCup1.png"
    }
  ],

  "coffee": [
    {
      "name": "دلة قهوة مع ضيافة",
      "name_en": "Coffee Pot with Hospitality",
      "calories": 140,
      "price": 35.00
      ,"image": "assets/menu/CoffeePot.png"
    },
    {
      "name": "كوب قهوة سعودية",
      "name_en": "Saudi Coffee Cup",
      "calories": 45,
      "price": 8.00
      ,"image": "assets/menu/SaudiCoffee.png"
    },
    {
      "name": "قهوة اليوم",
      "name_en": "Coffee of the Day",
      "calories": 90,
      "price": 9.00
      ,"image": "assets/menu/CoffeeDay.png"
    },
    {
      "name": "تمر",
      "name_en": "Dates",
      "calories": 281,
      "price": 6.00
      ,"image": "assets/menu/Dates.png"
    }
  ],


  "cold_drinks": [
    {
      "name": "ايس تي كركديه",
      "name_en": "Iced Tea Hibiscus",
      "price": 16.00
     , "image": "assets/menu/IcedTeaHibiscus.png"
    },
    {
      "name": "ايس تي خوخ",
      "name_en": "Iced Tea Peach",
      "price": 16.00
         , "image": "assets/menu/IcedTeaHibiPeach.png"
    },
    {
      "name": "ايس تي ليمون نعناع",
      "name_en": "Iced Tea Lemon Mint",
      "price": 16.00
         , "image": "assets/menu/IcedTeaLemonMint.png"
    },
    {
      "name": "ايس تي مانجو حبق",
      "name_en": "Iced Tea Mango Basil",
      "price": 16.00
         , "image": "assets/menu/IcedTeaMangoBasil.png"
    }
  ],
  "nuts_and_cake": [
    {
      "name": "شابورة",
      "name_en": "Ghraybeh",
      "calories": 70,
      "price": 6.00
    , "image": "assets/menu/Ghraybeh.png"
    },
    {
      "name": "مكسرات مشكلة",
      "name_en": "Mixed Nuts",
      "size": "علبة",
      "size_en": "Box",
      "calories": 135,
      "price": 10.00
           , "image": "assets/menu/MixedNuts.png"
    },
    {
      "name": "مكسرات ياباني",
      "name_en": "Japanese Nuts",
      "calories": 120,
      "price": 10.00
      , "image": "assets/menu/JapaneseNuts.png"
    }
  ]
};
let activeCategory = 'breakfast_meals';

// Fetch menu data
// async function fetchMenuData() {
//     try {
//         const response = await fetch('Script/data.json');
//         menuData = await response.json();
//         renderTabs();
//         renderMenuItems(activeCategory);
//     } catch (error) {
//         console.error('Error loading menu data:', error);
//     }
// }

// Render category tabs
function renderTabs() {
    const tabsContainer = document.getElementById('menuTabs');
    tabsContainer.innerHTML = '';

    categoryOrder.forEach((categoryKey, index) => {
        const meta = categoryMeta[categoryKey];
        const button = document.createElement('button');
        button.className = `menu-tab${index === 0 ? ' active' : ''}`;
        button.dataset.category = categoryKey;
        button.innerHTML = `${meta.icon} ${meta.name}`;

        button.addEventListener('click', () => {
            document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
            button.classList.add('active');
            activeCategory = categoryKey;
            renderMenuItems(categoryKey);
        });

        tabsContainer.appendChild(button);
    });
}

// Render menu items for a category
function renderMenuItems(categoryKey) {
    const contentContainer = document.getElementById('menuContent');
    const items = menuData[categoryKey] || [];

    let html = '<div class="menu-grid">';

    items.forEach(item => {
        let details = [];

        if (item.size) details.push(item.size);
        if (item.quantity) details.push(item.quantity);
        if (item.description) details.push(item.description);
        if (item.calories) details.push(`${item.calories} سعرة`);

        const imageSrc = item.image || 'assets/menu/placeholder.jpg';

        html += `
            <div class="menu-item">
                <div class="menu-image">
                    <img src="${imageSrc}" alt="${item.name}">
                </div>
                <div class="menu-info">
                    <h4>${item.name}</h4>
                    ${details.length > 0 ? `<p class="item-details">${details.join(' • ')}</p>` : ''}
                    <span class="price">${item.price.toFixed(2)} ر.س</span>
                </div>
            </div>
        `;
    });

    html += '</div>';
    contentContainer.innerHTML = html;
    contentContainer.classList.add('fade-in');
    setTimeout(() => contentContainer.classList.remove('fade-in'), 400);
}

// Initialize menu on page load
document.addEventListener('DOMContentLoaded', () => {
    renderTabs();
    renderMenuItems(activeCategory);

    // QR Code Generation
    const qrCodeElement = document.getElementById("qrcode");
    if (qrCodeElement && typeof QRCode !== 'undefined') {
        const websiteURL = window.location.href;

        new QRCode(qrCodeElement, {
            text: websiteURL,
            width: 120,
            height: 120,
            colorDark: "#2C1810",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H
        });

        // Display URL
        const urlDisplay = document.getElementById("urlDisplay");
        if (urlDisplay) {
            urlDisplay.textContent = websiteURL;
        }

        // Copy functionality
        const copyBtn = document.getElementById("copyBtn");
        if (copyBtn) {
            copyBtn.addEventListener("click", function() {
                navigator.clipboard.writeText(websiteURL).then(function() {
                    const feedback = document.getElementById("copyFeedback");
                    if (feedback) {
                        feedback.classList.add("show");
                        setTimeout(() => feedback.classList.remove("show"), 2000);
                    }
                });
            });
        }
    }
});