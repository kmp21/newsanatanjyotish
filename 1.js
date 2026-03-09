function selectPuja(pujaName) {
    document.getElementById('puja-name').value = pujaName;
    document.getElementById('booking-form').scrollIntoView({ behavior: 'smooth' });
}

function handlePujaBooking(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const name = formData.get('name');
    const phone = formData.get('phone');
    const email = formData.get('email');
    const puja = formData.get('puja-name');
    const message = formData.get('message') || 'No additional message';
    const whatsappMessage = encodeURIComponent(`Puja Booking Request:\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nPuja: ${puja}\nMessage: ${message}`);
    window.open(`https://wa.me/YOUR_WHATSAPP_NUMBER?text=${whatsappMessage}`, '_blank');
}