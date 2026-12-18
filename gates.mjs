export const stages = ['Unit tests', 'Build image', 'Smoke check', 'Export archive'];
export function evaluate(scenario) {
  const failures = { clean: -1, test: 0, smoke: 2 };
  if (!Object.hasOwn(failures, scenario)) throw new RangeError('Unknown scenario');
  const stop = failures[scenario];
  return stages.map((label, index) => {
    let status = 'Passed';
    if (stop === index) status = 'Failed';
    if (stop >= 0 && index > stop) status = 'Skipped';
    return { label, status };
  });
}
