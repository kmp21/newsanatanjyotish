// ============================================
// FILE: puja/puja-data.js
// PURPOSE: All puja data with complete descriptions
// ============================================

// Detect if we're in puja folder or root
const isInPujaFolder = window.location.pathname.includes('/puja/');
const IMAGE_PREFIX = isInPujaFolder ? "../images/" : "images/";

const PUJAS = {
  "Shiv-Bahupatraarchan": {
    name: "Shiv Bahupatraarchan Anushthan",
    image: IMAGE_PREFIX + "Shivratripujan2.png",
    imageSize: "medium",
    imageFit: "cover",
    description: "Very best and secret ritual of Devadhidev Mahadev for freedom from Trisharap (Dev's curse, Rishi's curse and Pitru's curse) and Tridosh (Grahdosh, Kuldosh and Sarpdosh) and to attain a happy, prosperous and worry-free life.",
    shortDesc: "Powerful Shiva ritual for curse removal and prosperity",
    date: "2026-02-15T08:00:00",
    bookingUrl: isInPujaFolder ? "puja-template.html?puja=Shiv-Bahupatraarchan" : "puja/puja-template.html?puja=Shiv-Bahupatraarchan",
    
    // PARTICIPATION OPTIONS WITH DESCRIPTIONS
    participation: [
      { 
        label: "Live Video Participation", 
        price: 500,
        desc: "Join live via video call, receive mantra diksha, get real-time blessings",
        includes: ["Live video streaming", "Personal mantra initiation", "Real-time blessings", "Video recording"]
      },
      { 
        label: "Offline Puja Report", 
        price: 300,
        desc: "Puja performed on your behalf, detailed report with photos",
        includes: ["Puja performed with your name", "High-resolution photos", "Detailed puja report", "Blessed prasad (courier)"]
      },
      { 
        label: "Only Video Recording", 
        price: 200,
        desc: "Full puja video recording sent within 24 hours",
        includes: ["Complete puja video", "Mantra chanting audio", "Digital certificate", "WhatsApp delivery"]
      }
    ],
    
    // SAMAGRI OPTIONS WITH DESCRIPTIONS
    samagri: [
      { 
        name: "Basic Samagri Kit", 
        price: 150, 
        image: IMAGE_PREFIX + "samagri1.jpg",
        desc: "Essential items: Havan kund, coconut, roli, rice, flowers",
        items: ["Copper havan kund", "Dry coconut", "Roli & rice", "Fresh flowers", "Camphor"]
      },
      { 
        name: "Premium Kit with Flowers", 
        price: 250, 
        image: IMAGE_PREFIX + "samagri2.jpg",
        desc: "Deluxe kit with special flowers, ghee, and silver coins",
        items: ["Premium havan samagri", "Fresh marigold garland", "Pure desi ghee", "Silver coin", "Sandalwood paste"]
      },
      { 
        name: "Donation to Temple", 
        price: 100, 
        image: IMAGE_PREFIX + "donation.jpg",
        desc: "Donate to Kashi Vishwanath Temple on your behalf",
        items: ["Temple donation receipt", "Blessed vibhuti", "Prasad from temple", "Digital certificate"]
      }
    ],
    
    pricing: {
      personal: 1500,
      family: 3000,
      extended: 5000
    }
  },

  "rati-kamdev": {
    name: "Rati-Kamdev Vishisht Archan Anushthan",
    image: IMAGE_PREFIX + "rati-kamdev.jpg",
    imageSize: "medium",
    imageFit: "cover",
    description: "Powerful puja for love, attraction and harmony. Invokes Lord Kamdev and Goddess Rati to bless devotees with loving relationships and marital bliss.",
    shortDesc: "Special puja for love, attraction and relationship harmony",
    date: "2026-02-23T06:00:00",
    bookingUrl: isInPujaFolder ? "puja-template.html?puja=rati-kamdev" : "puja/puja-template.html?puja=rati-kamdev",
    
    participation: [
      { 
        label: "Live Video Participation", 
        price: 400,
        desc: "Join the love puja live, receive special Kamdev mantra",
        includes: ["Live video streaming", "Kamdev mantra initiation", "Rose petal blessings", "Relationship counseling"]
      },
      { 
        label: "Offline Puja Report", 
        price: 250,
        desc: "Puja performed with your name, receive blessed items",
        includes: ["Personalized puja", "Couple photos on altar", "Blessed roli & rice", "Puja certificate"]
      },
      { 
        label: "Only Video Recording", 
        price: 150,
        desc: "Complete puja video with love mantra chanting",
        includes: ["Full HD video", "Mantra audio track", "Digital photo", "WhatsApp delivery"]
      }
    ],
    
    samagri: [
      { 
        name: "Basic Samagri Kit", 
        price: 120, 
        image: IMAGE_PREFIX + "samagri1.jpg",
        desc: "Love puja essentials: rose petals, gudhal, honey",
        items: ["Red rose petals", "Gudhal flowers", "Pure honey", "Sandalwood", "Camphor"]
      },
      { 
        name: "Premium Kit with Flowers", 
        price: 200, 
        image: IMAGE_PREFIX + "samagri2.jpg",
        desc: "Deluxe love offering with special herbs and sweets",
        items: ["Premium rose garland", "Sringar items", "Dry fruits", "Silver heart pendant", "Saffron"]
      },
      { 
        name: "Donation to Temple", 
        price: 80, 
        image: IMAGE_PREFIX + "donation.jpg",
        desc: "Donate to Kamakhya Temple for relationship blessings",
        items: ["Temple donation receipt", "Blessed red thread", "Kumkum", "Prasad"]
      }
    ],
    
    pricing: {
      personal: 1200,
      family: 2500,
      extended: 4500
    }
  },

  "shani-shanti": {
    name: "Navgrah Shanti Puja",
    image: IMAGE_PREFIX + "shani-shanti.jpg",
    imageSize: "medium",
    imageFit: "cover",
    description: "Reduces planetary obstacles and brings stability. This puja pacifies Saturn and other planets to remove obstacles, delays, and hardships from life.",
    shortDesc: "Planetary peace puja for removing obstacles and stability",
    date: "2026-03-05T07:00:00",
    bookingUrl: isInPujaFolder ? "puja-template.html?puja=shani-shanti" : "puja/puja-template.html?puja=shani-shanti",
    
    participation: [
      { 
        label: "Live Video Participation", 
        price: 600,
        desc: "Join the Shanti puja live, receive Shani mantra",
        includes: ["Live video streaming", "Shani mantra initiation", "Oil lamp blessing", "Remedial advice"]
      },
      { 
        label: "Offline Puja Report", 
        price: 350,
        desc: "Special puja with iron offerings, detailed report",
        includes: ["Tailabhishekam", "Black sesame offerings", "Iron ring blessing", "Detailed horoscope analysis"]
      },
      { 
        label: "Only Video Recording", 
        price: 250,
        desc: "Full Shanti puja recording with Navgrah mantra",
        includes: ["Complete puja video", "Navgrah stotram audio", "Blessed photo", "Digital certificate"]
      }
    ],
    
    samagri: [
      { 
        name: "Basic Samagri Kit", 
        price: 180, 
        image: IMAGE_PREFIX + "samagri1.jpg",
        desc: "Shani puja essentials: black sesame, mustard oil, iron",
        items: ["Black sesame seeds", "Mustard oil", "Iron nail & ring", "Blue flowers", "Black cloth"]
      },
      { 
        name: "Premium Kit with Flowers", 
        price: 280, 
        image: IMAGE_PREFIX + "samagri2.jpg",
        desc: "Complete Navgrah kit with 9 planetary items",
        items: ["9 planetary stones", "Copper yantra", "Special herbs", "Pure ghee", "Silver coin"]
      },
      { 
        name: "Donation to Temple", 
        price: 120, 
        image: IMAGE_PREFIX + "donation.jpg",
        desc: "Donate to Shani Temple for planetary peace",
        items: ["Temple donation receipt", "Blessed mustard oil", "Black thread", "Prasad"]
      }
    ],
    
    pricing: {
      personal: 1800,
      family: 3500,
      extended: 6000
    }
  }
};

// Debug info
console.log("📍 Puja Data Loaded:");
console.log("📁 Location:", isInPujaFolder ? "Inside puja folder" : "Root folder");
console.log("🖼️ Image prefix:", IMAGE_PREFIX);
console.log("📊 Total pujas:", Object.keys(PUJAS).length);