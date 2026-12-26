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
  const failure=rows.find(row=>row.status==='Failed');
  document.querySelector('#receipt').textContent = failure ? 'Delivery held at '+failure.label+'. Review this step before retrying.' : rows.at(-1).status === 'Passed'
    ? 'Archive ready for collection.' : 'Delivery held. No archive produced.';
}
scenario.addEventListener('change', render);
render();


