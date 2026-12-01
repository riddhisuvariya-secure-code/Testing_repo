import _ from 'lodash';

// lodash.template is the vulnerable function of CVE-2021-23337
export function renderGreeting(name) {
  const compiled = _.template('<h1>Hello <%- name %>!</h1>');
  return compiled({ name });
}
