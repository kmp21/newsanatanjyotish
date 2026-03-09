// File: puja-detail.js - FIXED FOR root/images/
document.addEventListener("DOMContentLoaded", function () {
  
  // Get puja from URL
  const urlParams = new URLSearchParams(window.location.search);
  const pujaKey = urlParams.get("puja");
  
  console.log("🔍 Debug: Puja Key from URL:", pujaKey);
  console.log("🔍 Debug: PUJAS loaded:", typeof PUJAS !== "undefined");
  
  // Check if puja exists
  if (!pujaKey || !PUJAS[pujaKey]) {
    console.error("❌ Puja not found for key:", pujaKey);
    document.getElementById("puja-title").innerText = "Puja Not Found";
    document.getElementById("puja-description").innerText = "The requested puja could not be found.";
    return;
  }
  
  const puja = PUJAS[pujaKey];
  console.log("✅ Loaded puja:", puja.name);
  // ===== ADD THIS FUNCTION AFTER LINE 22 (after const puja = PUJAS[pujaKey];) =====

// Update dynamic content based on puja
function updatePujaDetails(puja, pujaKey) {
  console.log("📝 Updating dynamic content for:", puja.name);
  
  // 1. BENEFITS - Different for each puja
  const benefits = {
    "Shiv-Bahupatraarchan": [
      "🕉️ Freedom from Trisharap (Dev, Rishi, Pitru curse)",
      "✨ Removal of Tridosh (Grah, Kul, Sarp dosh)",
      "🏠 Attain happy, prosperous and worry-free life",
      "🔱 Blessings of Lord Shiva for protection",
      "💑 Removes obstacles in marriage and career",
      "🧘 Spiritual growth and inner peace"
    ],
    "rati-kamdev": [
      "💖 Attract love and harmony in relationships",
      "💍 Remove obstacles in marriage",
      "🤝 Strengthen bond between couples",
      "🔥 Bring passion and romance",
      "🌙 Remove negative energies from relationship",
      "💞 Find your soulmate"
    ],
    "shani-shanti": [
      "🪐 Reduce planetary obstacles",
      "⚖️ Bring stability in life",
      "⛰️ Remove Shani dosha",
      "🛡️ Protection from accidents and delays",
      "📈 Success in career and business",
      "💰 Financial stability and growth"
    ]
  };
  
  // 2. DURATION - Different per puja
  const durations = {
    "Shiv-Bahupatraarchan": "3-4 hours",
    "rati-kamdev": "2-3 hours", 
    "shani-shanti": "2 hours"
  };
  
  // 3. PRIEST NAMES - Different per puja (specialized priests)
  const priests = {
    "Shiv-Bahupatraarchan": {
      name: "Pandit Ramesh Sharma",
      experience: "30+ years",
      specialty: "Shiva Tantra & Vedic Rituals",
      temple: "Kashi Vishwanath Temple"
    },
    "rati-kamdev": {
      name: "Pandit Vikas Joshi",
      experience: "20+ years",
      specialty: "Love & Relationship Pujas",
      temple: "Kamakhya Temple"
    },
    "shani-shanti": {
      name: "Pandit Suresh Tiwari",
      experience: "25+ years",
      specialty: "Navgrah & Shani Shanti",
      temple: "Shani Shingnapur"
    }
  };
  
  // 4. PROCEDURE DETAILS
  const procedures = {
    "Shiv-Bahupatraarchan": [
      "Ganesh Puja for obstacle removal",
      "Kalash Sthapana (sacred pot establishment)",
      "Shiv Abhishek with Panchamrit",
      "Bahupatraarchan (special leaf offerings)",
      "Maha Mrityunjaya Jaap (108 times)",
      "Purnahuti & Aarti"
    ],
    "rati-kamdev": [
      "Ganesh Puja",
      "Rati-Kamdev invocation",
      "Shodashopachara puja",
      "Mantra jaap (1008 times)",
      "Pushpaanjali (flower offerings)",
      "Aarti & Prasad"
    ],
    "shani-shanti": [
      "Shani Stuti",
      "Tailabhishekam (oil bath)",
      "Shani mantra jaap",
      "Shani Yantra puja",
      "Navgrah homa",
      "Aarti & Prasad distribution"
    ]
  };
  
  // ===== UPDATE THE DOM =====
  
  // Update benefits list
  const benefitsList = document.getElementById("benefits-list");
  if (benefitsList && benefits[pujaKey]) {
    benefitsList.innerHTML = benefits[pujaKey].map(benefit => 
      `<li>${benefit}</li>`
    ).join('');
  }
  
  // Update duration
  const durationEl = document.getElementById("puja-duration");
  if (durationEl && durations[pujaKey]) {
    durationEl.textContent = durations[pujaKey];
  }
  
  // Update priest information
  if (priests[pujaKey]) {
    const priest = priests[pujaKey];
    
    // Update priest name
    const priestNameEl = document.querySelector(".priest-details h4");
    if (priestNameEl) priestNameEl.textContent = priest.name;
    
    // Update priest details
    const priestDetails = document.querySelectorAll(".priest-details p");
    if (priestDetails.length >= 3) {
      priestDetails[0].innerHTML = `<i class="fas fa-certificate"></i> ${priest.experience} experience`;
      priestDetails[1].innerHTML = `<i class="fas fa-book"></i> ${priest.specialty}`;
      priestDetails[2].innerHTML = `<i class="fas fa-temple"></i> ${priest.temple}`;
    }
  }
  
  // Update procedure steps
  const procedureContent = document.getElementById("procedure-content");
  if (procedureContent && procedures[pujaKey]) {
    let stepsHTML = `<p><strong>Duration:</strong> <span id="puja-duration">${durations[pujaKey] || '2-3 hours'}</span></p>`;
    stepsHTML += `<p><strong>Materials:</strong> Complete puja samagri included</p>`;
    stepsHTML += `<p><strong>Priest:</strong> Experienced Vedic pandit</p>`;
    stepsHTML += `<p><strong>Mode:</strong> Live video streaming available</p>`;
    stepsHTML += `<p><strong>Procedure:</strong></p>`;
    stepsHTML += `<ol style="margin-left:20px; margin-top:5px;">`;
    procedures[pujaKey].forEach(step => {
      stepsHTML += `<li style="margin-bottom:8px;">${step}</li>`;
    });
    stepsHTML += `</ol>`;
    procedureContent.innerHTML = stepsHTML;
  }
  
  console.log("✅ Dynamic content updated for:", puja.name);
}

// ===== CALL THE FUNCTION =====
// Add this line AFTER the function and BEFORE image loading
updatePujaDetails(puja, pujaKey);
  
  // Update page content
  document.title = puja.name + " | Sanatan Jyotish";
  document.getElementById("puja-title").innerText = puja.name;
  document.getElementById("puja-description").innerText = puja.description;
  const extraContent = document.createElement("div");
extraContent.className = "extra-content";
extraContent.innerHTML = `
  <h3>Benefits of this Puja</h3>
  <ul>
    <li>Removes negative energies</li>
    <li>Brings peace & prosperity</li>
    <li>Improves relationships</li>
  </ul>
`;

document.getElementById("puja-description").after(extraContent);
  
  const pujaImage = document.getElementById("puja-image");
  let imagePath = puja.image;
  
  console.log("🖼️ Original image path:", imagePath);
  
  // Ensure image has proper styling
  pujaImage.style.cssText = `
    width: 100%;
    height: 300px;
    object-fit: cover;
    border-radius: 10px;
    margin-top: 20px;
    display: block;
    border: 3px solid #ffd700;
  `;
  
  pujaImage.alt = puja.name;
  pujaImage.src = imagePath;
  
  // Smart image error handling
  pujaImage.onerror = function() {
    console.warn("⚠️ Image failed to load:", imagePath);
    
    // Try alternative paths
    const altPaths = [
      imagePath,
      imagePath.replace("../images/", "images/"),
      "images/" + pujaKey + ".jpg",
      "images/" + pujaKey + ".png",
      "https://via.placeholder.com/400x300/FFCC80/5D4037?text=" + encodeURIComponent(puja.name.substring(0, 20))
    ];
    
    let found = false;
    for (let i = 0; i < altPaths.length; i++) {
      const testImg = new Image();
      testImg.src = altPaths[i];
      if (testImg.complete || testImg.naturalWidth > 0) {
        console.log("✅ Found image at alternative path:", altPaths[i]);
        pujaImage.src = altPaths[i];
        found = true;
        break;
      }
    }
    
    if (!found) {
      // Use placeholder
      pujaImage.src = "https://via.placeholder.com/400x300/FFCC80/5D4037?text=" + 
                     encodeURIComponent(puja.name.substring(0, 20));
      pujaImage.style.objectFit = "contain";
      pujaImage.style.background = "#fff8e1";
      pujaImage.style.padding = "20px";
      pujaImage.style.border = "2px dashed #9B1C1C";
    }
  };
  
  // Create participation options
  const partBox = document.getElementById("participation-options");
  partBox.innerHTML = "";
  
  if (puja.participation && puja.participation.length > 0) {
    puja.participation.forEach((option, index) => {
      const div = document.createElement("div");
      div.className = "option-card";
      div.innerHTML = `
        <input type="radio" name="participation" value="${option.price}" 
               id="part${index}" ${index === 0 ? "checked" : ""}>
        <label for="part${index}">
          <strong>${option.label}</strong><br>
          <span class="option-price">₹${option.price}</span><br>
          <small class="option-desc">
    ${option.desc ? option.desc : "Includes complete ritual process"}
  </small>
        </label>
      `;
      partBox.appendChild(div);
    });
  } else {
    partBox.innerHTML = '<p style="color:#666; padding:20px; text-align:center;">No participation options available.</p>';
  }
  
  // Create samagri options
  const samagriBox = document.getElementById("samagri-container");
  samagriBox.innerHTML = "";
  
  if (puja.samagri && puja.samagri.length > 0) {
    puja.samagri.forEach((item, index) => {
      const div = document.createElement("div");
      div.className = "samagri-card";
      div.innerHTML = `
        <div class="samagri-info">
          <h4>${item.name}</h4>
          <p class="samagri-price">₹${item.price}</p>
        </div>
        <button class="add-btn" data-price="${item.price}">+ Add</button>
      `;
      samagriBox.appendChild(div);
    });
  } else {
    samagriBox.innerHTML = '<p style="color:#666; padding:20px; text-align:center;">No additional samagri available.</p>';
  }
  
  // Initialize total
  let total = puja.participation && puja.participation[0] ? puja.participation[0].price : 0;
  updateTotal();
  
  // Update total display
  function updateTotal() {
    document.getElementById("total-amount").innerText = total;
    
    const name = document.getElementById("name").value.trim();
    const whatsapp = document.getElementById("whatsapp").value.trim();
    const payBtn = document.getElementById("pay-btn");
    
    if (total > 0 && name && whatsapp.length >= 10) {
      payBtn.disabled = false;
      payBtn.innerHTML = `<i class="fas fa-lock"></i> Proceed to Pay ₹${total}`;
      payBtn.style.background = "linear-gradient(135deg, #9B1C1C, #E67E22)";
      payBtn.style.cursor = "pointer";
    } else {
      payBtn.disabled = true;
      payBtn.innerHTML = "Proceed to Payment";
      payBtn.style.background = "#ccc";
      payBtn.style.cursor = "not-allowed";
    }
  }
  
  // Samagri button click handler
  samagriBox.addEventListener("click", function(e) {
    if (e.target.classList.contains("add-btn")) {
      const button = e.target;
      const card = button.parentElement;
      const price = Number(button.getAttribute("data-price"));
      
      if (card.classList.contains("active")) {
        // Remove
        card.classList.remove("active");
        button.textContent = "+ Add";
        button.style.background = "#f04e23";
        total -= price;
      } else {
        // Add
        card.classList.add("active");
        button.textContent = "✓ Added";
        button.style.background = "#2e7d32";
        total += price;
      }
      
      updateTotal();
    }
  });
  
  // Participation change
  document.addEventListener("change", function(e) {
    if (e.target.name === "participation") {
      // Reset total to new participation price
      total = Number(e.target.value);
      
      // Add all active samagri
      document.querySelectorAll(".samagri-card.active").forEach(card => {
        const button = card.querySelector(".add-btn");
        const price = Number(button.getAttribute("data-price"));
        total += price;
      });
      
      updateTotal();
    }
  });
  
  // Form input events
  document.getElementById("name").addEventListener("input", updateTotal);
  document.getElementById("whatsapp").addEventListener("input", updateTotal);
  
  // Payment button click
  document.getElementById("pay-btn").addEventListener("click", function() {
    if (this.disabled) return;
    
    const name = document.getElementById("name").value.trim();
    const whatsapp = document.getElementById("whatsapp").value.trim();
    
    if (!name || !whatsapp || whatsapp.length < 10) {
      alert("Please enter valid name and WhatsApp number (10 digits minimum)");
      return;
    }
    
    // Get selected participation
    const selectedPart = document.querySelector('input[name="participation"]:checked');
    const partLabel = selectedPart ? selectedPart.parentElement.querySelector("strong").textContent : "";
    
    console.log("💳 Starting payment for:", puja.name, "Amount: ₹", total);
    
    // Razorpay Options
    const options = {
      key: "rzp_live_S3js86kfNqWww3", 
      amount: total * 100, // Amount in paise
      currency: "INR",
      name: "Sanatan Jyotish",
      description: `${puja.name} - ${partLabel}`,
      handler: function(response) {
        console.log("✅ Payment successful:", response);
        
        // Payment success
        alert(`✅ Payment Successful!\n\n📄 Payment ID: ${response.razorpay_payment_id}\n💰 Amount: ₹${total}\n📱 WhatsApp: ${whatsapp}\n\nWe will contact you within 24 hours.`);
        
        // Save to localStorage
        const booking = {
          name: name,
          whatsapp: whatsapp,
          puja: puja.name,
          amount: total,
          paymentId: response.razorpay_payment_id,
          date: new Date().toLocaleString()
        };
        localStorage.setItem("lastBooking", JSON.stringify(booking));
        
        // Redirect to thank you page
        setTimeout(() => {
          window.location.href = "thank-you.html";
        }, 2000);
      },
      prefill: {
        name: name,
        contact: whatsapp,
        email: ""
      },
      notes: {
        puja: puja.name,
        pujaKey: pujaKey
      },
      theme: {
        color: "#9B1C1C"
      },
      modal: {
        ondismiss: function() {
          console.log("Payment modal closed by user");
        }
      }
    };
    
    // Open Razorpay
    try {
      const rzp = new Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error("❌ Razorpay error:", error);
      alert("Payment gateway error. Please try again or contact support.");
    }
  });
  
  // Initial update
  updateTotal();
  
  console.log("✅ Puja detail page loaded successfully!");
});