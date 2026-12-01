// The module name is only known at runtime, so Jelly cannot follow this
// import: it is reported in coverage_gaps.
export function loadPlugin(name) {
  return import(`./plugins/${name}.js`);
}
