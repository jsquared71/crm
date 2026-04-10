const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.panel');

for (const tab of tabs) {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    panels.forEach((p) => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.tab).classList.add('active');
  });
}

const dataEntries = [
  {
    id: 'de-1001',
    name: 'NP Summit 2026',
    center: 'OES',
    organizations: ['City Chamber', 'ABC Nonprofit'],
    attendeeCount: 230,
    revenue: 14000,
    facultyPay: 3500,
  },
  {
    id: 'de-1002',
    name: '21st Century Workshop Series',
    center: 'OES',
    organizations: ['Pitt County Schools', 'Future Leaders Inc.'],
    attendeeCount: 75,
    revenue: 5400,
    facultyPay: 1800,
  },
];

const select = document.getElementById('entrySelect');
const details = document.getElementById('entryDetails');

for (const entry of dataEntries) {
  const option = document.createElement('option');
  option.value = entry.id;
  option.textContent = `${entry.name} (${entry.id})`;
  select.appendChild(option);
}

function renderEntry(id) {
  const entry = dataEntries.find((e) => e.id === id);
  if (!entry) {
    details.innerHTML = '<p>No entry found.</p>';
    return;
  }

  const profit = entry.revenue - entry.facultyPay;

  details.innerHTML = `
    <p><strong>Center:</strong> ${entry.center}</p>
    <p><strong>Organizations linked:</strong> ${entry.organizations.join(', ')}</p>
    <p><strong>Attendees:</strong> ${entry.attendeeCount}</p>
    <p><strong>Revenue:</strong> $${entry.revenue.toLocaleString()}</p>
    <p><strong>Faculty Pay:</strong> $${entry.facultyPay.toLocaleString()}</p>
    <p><strong>Profit:</strong> $${profit.toLocaleString()}</p>
    <p class="muted"><strong>Junction table concept:</strong> <code>data_entry_organizations(data_entry_id, organization_id)</code></p>
  `;
}

select.addEventListener('change', (event) => {
  renderEntry(event.target.value);
});

renderEntry(dataEntries[0].id);
