(() => {
  const form = document.querySelector('#booking-form');
  if (!form) return;
  const { arrival, departure, guests, plan } = form.elements;
  const departureField = document.querySelector('#booking-departure-field');
  const arrivalLabel = document.querySelector('#booking-arrival-label');
  const formatter = new Intl.DateTimeFormat('es-CL', { dateStyle: 'long' });

  function localIso(date) {
    return [String(date.getFullYear()), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
  }

  function asLocalDate(iso) {
    const [year, month, day] = iso.split('-').map(Number);
    return new Date(year, month - 1, day, 12);
  }

  function syncFields() {
    const dayVisit = plan.value === 'Día de piscina';
    arrivalLabel.textContent = dayVisit ? 'Día de visita' : 'Llegada';
    departureField.hidden = dayVisit;
    departure.disabled = dayVisit;
    departure.required = !dayVisit;
    arrival.min = localIso(new Date());
    const earliest = asLocalDate(arrival.value > arrival.min ? arrival.value : arrival.min);
    earliest.setDate(earliest.getDate() + 1);
    departure.min = localIso(earliest);
  }

  form.addEventListener('input', syncFields);
  form.addEventListener('change', syncFields);
  form.addEventListener('focusin', syncFields);
  form.addEventListener('submit', event => {
    event.preventDefault();
    syncFields();
    if (!form.reportValidity()) return;

    const start = formatter.format(asLocalDate(arrival.value));
    const dateText = departure.disabled ? 'el ' + start : 'del ' + start + ' al ' + formatter.format(asLocalDate(departure.value));
    const count = guests.valueAsNumber;
    const text = '¡Hola, Puerta del Sol! Quisiera consultar disponibilidad.\n\nPlan: ' + plan.value + '\nFecha: ' + dateText + '\nPersonas: ' + count + '\n\n¿Me pueden confirmar el precio y la disponibilidad?';
    const chat = new URL('https://wa.me/56974762567');
    chat.searchParams.set('text', text);
    window.location.assign(chat.href);
  });

  syncFields();
  form.hidden = false;
})();
