// File: puja-detail.js
document.addEventListener("DOMContentLoaded", function () {
  
    // Get puja from URL
    const urlParams = new URLSearchParams(window.location.search);
    const pujaKey = urlParams.get("puja");
    
    // Check if puja exists
    if (!pujaKey || !PUJAS[pujaKey]) {
      alert("Puja not found!");
      return;
    }
    
    const puja = PUJAS[pujaKey];
    
    // Update page content
    document.title = puja.name + " | Sanatan Jyotish";
    document.getElementById("puja-title").innerText = puja.name;
    document.getElementById("puja-description").innerText = puja.description;
    document.getElementById("puja-image").src = puja.image;
    document.getElementById("puja-image").style.display = "block";
    
    // Create participation options
    const partBox = document.getElementById("participation-options");
    partBox.innerHTML = "";
    
    puja.participation.forEach((option, index) => {
      const label = document.createElement("label");
      label.className = "option-card";
      label.innerHTML = `
        <input type="radio" name="participation" value="${option.price}" ${index === 0 ? "checked" : ""}>
        ${option.label} – ₹${option.price}
      `;
      partBox.appendChild(label);
    });
    
    // Create samagri options
    const samagriBox = document.getElementById("samagri-container");
    samagriBox.innerHTML = "";
    
    puja.samagri.forEach(item => {
      const div = document.createElement("div");
      div.className = "samagri-card";
      div.innerHTML = `
        <div style="flex-grow:1;">
          <strong>${item.name}</strong>
          <p style="color:#9B1C1C; margin-top:5px;">₹${item.price}</p>
        </div>
        <button class="add-btn" data-price="${item.price}">+ Add</button>
      `;
      samagriBox.appendChild(div);
    });
    
    // Initialize total amount
    let total = puja.participation[0].price;
    updateTotal();
    
    // Update total function
    function updateTotal() {
      document.getElementById("total-amount").innerText = total;
      
      // Enable/disable payment button
      const name = document.getElementById("name").value.trim();
      const whatsapp = document.getElementById("whatsapp").value.trim();
      const payBtn = document.getElementById("pay-btn");
      
      if (total > 0 && name && whatsapp.length >= 10) {
        payBtn.disabled = false;
        payBtn.style.background = "linear-gradient(135deg, #9B1C1C, #E67E22)";
      } else {
        payBtn.disabled = true;
        payBtn.style.background = "#ccc";
      }
    }
    
    // Participation change event
    document.addEventListener("change", function(e) {
      if (e.target.name === "participation") {
        // Reset total to new participation price
        total = Number(e.target.value);
        
        // Add all active samagri
        document.querySelectorAll(".samagri-card.active").forEach(card => {
          const price = card.querySelector(".add-btn").getAttribute("data-price");
          total += Number(price);
        });
        
        updateTotal();
      }
    });
    
    // Samagri add/remove event
    samagriBox.addEventListener("click", function(e) {
      if (e.target.classList.contains("add-btn")) {
        const card = e.target.closest(".samagri-card");
        const price = e.target.getAttribute("data-price");
        
        if (card.classList.contains("active")) {
          // Remove
          card.classList.remove("active");
          e.target.textContent = "+ Add";
          e.target.style.background = "#f04e23";
          total -= Number(price);
        } else {
          // Add
          card.classList.add("active");
          e.target.textContent = "✓ Added";
          e.target.style.background = "#2e7d32";
          total += Number(price);
        }
        
        updateTotal();
      }
    });
    
    // Form input events
    document.getElementById("name").addEventListener("input", updateTotal);
    document.getElementById("whatsapp").addEventListener("input", updateTotal);
    
    // Payment button click
    document.getElementById("pay-btn").addEventListener("click", function() {
      if (this.disabled) return;
      
      const name = document.getElementById("name").value;
      const whatsapp = document.getElementById("whatsapp").value;
      
      alert(`Booking confirmed!\n\nName: ${name}\nWhatsApp: ${whatsapp}\nTotal: ₹${total}\n\nYou will receive payment link on WhatsApp.`);
    });
  });