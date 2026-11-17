export const goTo = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
