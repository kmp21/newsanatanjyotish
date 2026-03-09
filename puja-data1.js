// File: puja-data.js - ALL IMAGES IN root/images/
const PUJAS = {
  "Shiv-Bahupatraarchan": {
    name: "Shiv Bahupatraarchan Anushthan",
    image: "/newsanatanjyotish/images/Shivratripujan1.png",  // ← From puja/ to root/images/
    imageSize: "medium",
    imageFit: "cover",
    description: "Very best and secret ritual of Devadhidev Mahadev for freedom from Trisharap (Dev's curse, Rishi's curse and Pitru's curse) and Tridosh (Grahdosh, Kuldosh and Sarpdosh) and to attain a happy, prosperous and worry-free life.",
    date: "2026-02-15T08:00:00",
    bookingUrl: "puja/puja-template.html?puja=Shiv-Bahupatraarchan",
    participation: [
      { label: "Personal", price: 501, desc: "For one individual" },
      { label: "Couple", price: 701, desc: "For husband & wife" },
      { label: "With Family", price: 1101, desc: "Up to 5 family members" }
    ],
    samagri: [
      { name: "Basic Samagri Kit", price: 150, image: "../images/samagri1.jpg" },
      { name: "Premium Kit with Flowers", price: 250, image: "../images/samagri2.jpg" },
      { name: "Donation to Temple", price: 100, image: "../images/donation.jpg" }
    ],
    pricing: {
      personal: 1500,
      family: 3000,
      extended: 5000
    }
  },

  "rati-kamdev": {
    name: "Rati-Kamdev Vishisht Archan Anushthan",
    image: "/newsanatanjyotish/images/rati-kamdev.jpg",  // ← From puja/ to root/images/
    imageSize: "medium",
    imageFit: "cover",
    description: "Powerful puja for love, attraction and harmony.",
    date: "2026-02-23T06:00:00",
    bookingUrl: "puja/puja-template.html?puja=rati-kamdev",
    participation: [
      { label: "Live Video Participation", price: 400 },
      { label: "Offline Puja Report", price: 250 },
      { label: "Only Video Recording", price: 150 }
    ],
    samagri: [
      { name: "Basic Samagri Kit", price: 120, image: "../images/samagri1.jpg" },
      { name: "Premium Kit with Flowers", price: 200, image: "../images/samagri2.jpg" },
      { name: "Donation to Temple", price: 80, image: "../images/sandalwood.jpg" }
    ],
    pricing: {
      personal: 1200,
      family: 2500,
      extended: 4500
    }
  },

  "shani-shanti": {
    name: "Navgrah Shanti Puja",
    image: "/newsanatanjyotish/images/shani-shanti.jpg",  // ← From puja/ to root/images/
    imageSize: "medium",
    imageFit: "cover",
    description: "Reduces planetary obstacles and brings stability.",
    date: "2026-03-05T07:00:00",
    bookingUrl: "puja/puja-template.html?puja=shani-shanti",
    participation: [
      { label: "Live Video Participation", price: 600 },
      { label: "Offline Puja Report", price: 350 },
      { label: "Only Video Recording", price: 250 }
    ],
    samagri: [
      { name: "Basic Samagri Kit", price: 180, image: "../images/samagri1.jpg" },
      { name: "Premium Kit with Flowers", price: 280, image: "../images/samagri2.jpg" },
      { name: "Donation to Temple", price: 120, image: "../images/tiloil.jpg" }
    ],
    pricing: {
      personal: 1800,
      family: 3500,
      extended: 6000
    }
  }
};