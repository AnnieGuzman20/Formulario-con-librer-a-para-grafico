// Referencias
const hombresInput = document.getElementById('hombres');
const mujeresInput = document.getElementById('mujeres');
const ninosInput = document.getElementById('ninos');
const enveInput = document.getElementById('envejecientes');
const chartTypeSelect = document.getElementById('chartType');
const updateBtn = document.getElementById('updateBtn');
const resetBtn = document.getElementById('resetBtn');

const labels = ['Hombres', 'Mujeres', 'Niños', 'Envejecientes'];

// Crear gráfico al inicio
const ctx = document.getElementById('populationChart').getContext('2d');
let chartConfig = {
  type: 'bar',
  data: {
    labels: labels,
    datasets: [{
      label: 'Población',
      data: [], 
      backgroundColor: [
        'rgba(54,162,235,0.8)',
        'rgba(255,99,132,0.8)',
        'rgba(255,205,86,0.8)',
        'rgba(153,102,255,0.8)'
      ],
      borderColor: [
        'rgba(54,162,235,1)',
        'rgba(255,99,132,1)',
        'rgba(255,205,86,1)',
        'rgba(153,102,255,1)'
      ],
      borderWidth: 1
    }]
  },
  options: {
    maintainAspectRatio: false,
    responsive: true,
    plugins: {
      legend: { display: true }
    },
    scales: {
      y: { beginAtZero: true }
    }
  }
};

let populationChart = new Chart(ctx, chartConfig);

// Función para actualizar el gráfico
function updateChart() {
  const values = [
    hombresInput.value ? parseInt(hombresInput.value) : null,
    mujeresInput.value ? parseInt(mujeresInput.value) : null,
    ninosInput.value ? parseInt(ninosInput.value) : null,
    enveInput.value ? parseInt(enveInput.value) : null
  ];

  // Si todos los inputs están vacíos, dejar gráfico vacío
  if (values.every(v => v === null)) {
    populationChart.data.datasets[0].data = [];
    populationChart.update();
    return;
  }


  const finalValues = values.map(v => v === null ? 0 : v);

  const selectedType = chartTypeSelect.value;

  if (populationChart.config.type !== selectedType) {
    populationChart.destroy();
    chartConfig.type = selectedType;
    chartConfig.data.datasets[0].data = finalValues;
    populationChart = new Chart(ctx, chartConfig);
  } else {
    populationChart.data.datasets[0].data = finalValues;
    populationChart.update();
  }
}

// Botones
updateBtn.addEventListener('click', updateChart);

resetBtn.addEventListener('click', () => {
  hombresInput.value = '';
  mujeresInput.value = '';
  ninosInput.value = '';
  enveInput.value = '';
  if (populationChart) {
    populationChart.data.datasets[0].data = [];
    populationChart.update();
  }
});


// Evitar que el formulario se envíe
document.getElementById('dataForm').addEventListener('submit', e => {
  e.preventDefault();
  updateChart();
});
