// script.js

// Get references to the form element and the output container
const form = document.getElementById('gameForm');
const output = document.getElementById('output');

// Listen for the form's submit event
form.addEventListener('submit', (event) => {
  event.preventDefault(); // Prevent default form submission (page reload)

  // 1. Read values from each input field
  const username = document.getElementById('username').value;
  const weapons  = document.getElementById('weapons').value;
  const health   = document.getElementById('health').value;
  const points   = document.getElementById('points').value;

  // 2. Build and inject HTML to show those values in the output div
  output.innerHTML = `
    <p><strong>User Name:</strong> ${username}</p>
    <p><strong>Weapons:</strong> ${weapons}</p>
    <p><strong>Health/Damage:</strong> ${health}</p>
    <p><strong>Point Total:</strong> ${points}</p>
  `;

  // 3. (Optional) Reset the form for new entries
  // form.reset();
});
