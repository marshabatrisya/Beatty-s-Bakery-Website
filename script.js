// Simulated login: not real security.
const form = document.getElementById('loginForm');
if (form) form.addEventListener('submit', function(event) {
  event.preventDefault();
  if (document.getElementById('username').value === 'admin' && document.getElementById('password').value === '12345') {
    window.location.href = 'dashboard.html';
  } else document.getElementById('error').textContent = 'Invalid username or password.';
});
// Filter table rows.

const search = document.getElementById('search');
if (search) search.addEventListener('input', function() {
  document.querySelectorAll('tbody tr').forEach(row => {
    row.hidden = !row.textContent.toLowerCase().includes(search.value.toLowerCase());
  });
});
const canvas = document.getElementById('salesChart');
if (canvas && typeof Chart !== 'undefined') new Chart(canvas, {
  type: 'bar', data: { labels: ['Jan','Feb','Mar'], datasets: [{label:'Completed sales (RM)',data:[45,0,154],backgroundColor:'#198754'}]},
  options: {responsive:true,maintainAspectRatio:false,scales:{y:{beginAtZero:true}}}
});
