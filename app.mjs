import { evaluate } from './gates.mjs';
const scenario = document.querySelector('#case');
function render() {
  const rows = evaluate(scenario.value);
  document.querySelector('#record').replaceChildren(...rows.map(({label, status}) => {
    const row = document.createElement('li');
    const stamp = document.createElement('strong');
    stamp.textContent = status;
    stamp.className = status.toLowerCase();
    row.append(label, stamp);
    return row;
  }));
  document.querySelector('#receipt').textContent = rows.at(-1).status === 'Passed'
    ? 'Archive ready for collection.' : 'Delivery held. No archive produced.';
}
scenario.addEventListener('change', render);
render();
