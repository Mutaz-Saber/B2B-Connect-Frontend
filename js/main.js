document.querySelector("form").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Login clicked (frontend only)");
});
// Toggle password visibility
document.querySelectorAll('.toggle-password').forEach(icon => {
    icon.addEventListener('click', () => {
        const input = icon.previousElementSibling;
        input.type = input.type === 'password' ? 'text' : 'password';
    });
});

// Sales Chart
const ctx = document.getElementById('salesChart');

if (ctx) {
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['5k','10k','15k','20k','25k','30k','35k','40k','45k','50k','55k','60k'],
            datasets: [{
                label: 'Sales',
                data: [20,45,30,85,40,55,25,45,70,55,42,58],
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59,130,246,0.15)',
                fill: true,
                tension: 0.4,
                pointRadius: 4
            }]
        },
        options: {
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: true } }
        }
    });
}

//asdasdasdasd

document.querySelectorAll('.heart').forEach(h => {
  h.addEventListener('click', () => {
    h.classList.toggle('active');
  });
});

document.querySelectorAll('.inbox-tabs button').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.inbox-tabs button')
      .forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});
