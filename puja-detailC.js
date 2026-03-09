document.addEventListener("DOMContentLoaded", function () {

  const urlParams = new URLSearchParams(window.location.search);
  const pujaKey = urlParams.get("puja");

  if (!pujaKey || !PUJAS[pujaKey]) {
    console.error("Invalid puja key:", pujaKey);
    return;
  }

  const puja = PUJA_DATA[pujaKey];

  document.getElementById("puja-title").innerText = puja.title;
  document.getElementById("puja-description").innerText = puja.description;
  document.getElementById("puja-image").src = puja.image;

  let basePrice = puja.pricing.personal;
  updateTotal(basePrice);

});


  const totalBox = document.getElementById("total");
  const stickyTotal = document.getElementById("sticky-total");

  // PARTICIPATION
  const partBox = document.getElementById("participation-options");
  puja.participation.forEach((p, i) => {
    const label = document.createElement("label");
    label.className = "option-card";
    label.innerHTML = `
      <input type="radio" name="participation" value="${p.price}" ${i === 0 ? "checked" : ""}>
      ${p.label} – ₹${p.price}
    `;
    partBox.appendChild(label);
  });

  // SAMAGRI
  const samagriBox = document.getElementById("samagri-list");
  puja.samagri.forEach(item => {
    const card = document.createElement("div");
    card.className = "samagri-card";
    card.dataset.price = item.price;
    card.innerHTML = `
      <img src="${item.image}">
      <h4>${item.name}</h4>
      <p>₹${item.price}</p>
      <button class="add-btn">+ Add</button>
    `;
    samagriBox.appendChild(card);
  });

  function updateTotal() {
    total = basePrice;
    document.querySelectorAll(".samagri-card.active").forEach(c => {
      total += Number(c.dataset.price);
    });
    totalBox.innerText = total;
    stickyTotal.innerText = total;
  }

  // EVENTS
  document.querySelectorAll('input[name="participation"]').forEach(r => {
    r.addEventListener("change", () => {
      basePrice = Number(r.value);
      updateTotal();
    });
  });

  document.querySelectorAll(".samagri-card").forEach(card => {
    const btn = card.querySelector(".add-btn");
    btn.addEventListener("click", () => {
      card.classList.toggle("active");
      btn.innerText = card.classList.contains("active") ? "✓ Added" : "+ Add";
      updateTotal();
    });
  });

  updateTotal();
});
