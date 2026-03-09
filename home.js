// ===== home.js - Home Page Puja Display =====
document.addEventListener("DOMContentLoaded", function() {
    console.log("🏠 Home page script loaded");
    
    // Check if PUJAS is loaded
    if (typeof PUJAS === "undefined") {
        console.error("❌ PUJAS not loaded! Check path to puja-data.js");
        return;
    }
    
    // 1. Populate Upcoming Pujas Grid
    const upcomingGrid = document.getElementById("upcomingPujaGrid");
    if (upcomingGrid) {
        upcomingGrid.innerHTML = "";
        
        // Get first 3 pujas for upcoming section
        const pujaKeys = Object.keys(PUJAS).slice(0, 3);
        
        pujaKeys.forEach(key => {
            const p = PUJAS[key];
            const card = document.createElement("div");
            card.className = "puja-card upcoming";
            
            const timerId = `home-timer-${key}`;
            
            card.innerHTML = `
                <img src="${p.image}" alt="${p.name}" 
                     onerror="this.src='https://via.placeholder.com/400x220/9B1C1C/fff?text=${encodeURIComponent(p.name.substring(0,20))}'">
                <h3>${p.name}</h3>
                <p>${p.description.length > 100 ? p.description.substring(0, 100) + '...' : p.description}</p>
                <div class="puja-timer" id="${timerId}" data-date="${p.date}">Loading...</div>
                <a href="puja/puja-template.html?puja=${key}" class="btn primary">Participate Now</a>
            `;
            
            upcomingGrid.appendChild(card);
            
            // Start timer
            if (window.startHomeTimer) {
                window.startHomeTimer(timerId, p.date);
            }
        });
    }
    
    // 2. Populate Online Puja Services Grid
    const onlineGrid = document.getElementById("onlinePujaGrid");
    if (onlineGrid) {
        onlineGrid.innerHTML = "";
        
        Object.keys(PUJAS).forEach(key => {
            const p = PUJAS[key];
            const card = document.createElement("div");
            card.className = "puja-card";
            
            card.innerHTML = `
                <img src="${p.image}" alt="${p.name}" 
                     onerror="this.src='https://via.placeholder.com/400x220/9B1C1C/fff?text=${encodeURIComponent(p.name.substring(0,20))}'">
                <h3>${p.name}</h3>
                <p>${p.description.length > 100 ? p.description.substring(0, 100) + '...' : p.description}</p>
                <a href="puja/puja-template.html?puja=${key}" class="btn primary">Participate Now</a>
            `;
            
            onlineGrid.appendChild(card);
        });
    }
    
    console.log("✅ Home page populated with pujas");
});