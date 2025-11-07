// Extracted JavaScript functions from the HTML for testing purposes

function submitReserve() {
  const name = document.getElementById('name').value;
  const phone = document.getElementById('phone').value;
  const email = document.getElementById('email').value;
  
  if (!name || !phone || !email) {
    document.getElementById('formMessage').innerText = 'Please fill required fields.';
    return;
  }
  
  // In production: POST to your backend / payment gateway
  document.getElementById('formMessage').innerText = 'Thanks! We have received your request. A specialist will contact you within 1 business day.';
}

function calcEMI() {
  const P = Number(document.getElementById('loanAmount').value);
  const r = Number(document.getElementById('interest').value) / 100 / 12;
  const n = Number(document.getElementById('tenure').value);
  
  if (!P || !r || !n) {
    document.getElementById('emiResult').innerText = 'Enter valid loan details';
    return;
  }
  
  const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  document.getElementById('emiResult').innerText = 'Approx. EMI: ₹' + Math.round(emi).toLocaleString();
}

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { submitReserve, calcEMI };
}
