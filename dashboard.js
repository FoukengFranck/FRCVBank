const body = document.body;
const openSidebar = document.querySelector('#openSidebar');
const closeSidebar = document.querySelector('#closeSidebar');
const toggleTheme = document.querySelector('.toogle-theme');
const sidebar = document.querySelector('.main-sidebar');
const light = toggleTheme.children[0];
const dark = toggleTheme.children[1];
const poucentage = document.querySelector('.poucentage p');

openSidebar.addEventListener('click', () => {
    sidebar.style.left = '0%';
})

closeSidebar.addEventListener('click', () => {
    sidebar.style.left = '-100%';
})

toggleTheme.addEventListener('click', changeTheme)

function changeTheme() {
    if (body.classList.contains('dark-mode')) {
        lightMode();
    } else if (!body.classList.contains('dark-mode')) {
        darkMode();
    }
}

if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    darkMode();
}

function lightMode(){
    body.classList.remove('dark-mode')
    light.classList.add('active')
    dark.classList.remove('active')
}

function darkMode(){
    body.classList.add('dark-mode')
    light.classList.remove('active')
    dark.classList.add('active')
}

// poucentage.forEach((e, i) => {
//     let val = parseInt(e.textContent); 
//     let circle = document.getElementById('circle${i + 1}');
//     let r = circle.getAttribute('r');
//     let circ = Math.PI * 2 * r;
//     let counter = 0;
//     let fillValue = (circ * (100 - val)) / 100;
//     setInterval(() => {
//         if (counter === val) {
//             clearInterval();
//         } else {
//           counter += 1;
//           e.innerText = counter + '%';
//           circle.style.strokeDashoffset = fillValue;
//         }
//     }, 1000 / val);
    
// });

const ctx = document.getElementById('deposit-withdrawal-chart').getContext('2d');

new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
      datasets: [
        {
          label: 'Dépôts',
          data: [1500, 2000, 1800, 2200, 1900, 2100, 1700],
          borderColor: '#2ecc71',
          backgroundColor: 'rgba(46, 204, 113, 0.1)',
          fill: true,
          tension: 0.4
        },
        {
          label: 'Retraits',
          data: [-1000, -1200, -1100, -1300, -1050, -1150, -900],
          borderColor: '#e74c3c',
          backgroundColor: 'rgba(231, 76, 60, 0.1)',
          fill: true,
          tension: 0.4
        }
      ]
    },
    options: {
      responsive: true, // 👈 Très important pour la réactivité
      maintainAspectRatio: false, // 👈 Permet au graphique de s'adapter à la hauteur/width du contenant
      scales: {
        y: {
          beginAtZero: false,
          ticks: {
            callback: function(value) {
              return value > 0 ? `+${value}` : value;
            }
          }
        }
      },
      plugins: {
        legend: {
          labels: {
            color: 'white'
          }
        }
      }
    }
});