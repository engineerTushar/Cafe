const form = document.getElementById('reserveForm');
const successMsg = document.getElementById('successMsg');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  // Show success message
  successMsg.textContent = "✅ Your reservation is confirmed! See you soon!";

  // After 3 seconds, go back to homepage
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 3000);

  form.reset();
});
