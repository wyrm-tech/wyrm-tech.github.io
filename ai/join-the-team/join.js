(() => {
  const roleIds = ['sales', 'consultancy'];
  const shares = { sales: 25, consultancy: 50 };
  const inputs = roleIds.map((id) => document.getElementById(`role-${id}`));
  const storageKey = 'wyrmtech-ai-team-roles';

  function saveRoles() {
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(
        roleIds.filter((id, index) => inputs[index].checked)
      ));
    } catch {
      // The role chooser still works when browser storage is unavailable.
    }
  }

  function restoreRoles() {
    try {
      const selected = JSON.parse(sessionStorage.getItem(storageKey) || '[]');
      inputs.forEach((input, index) => {
        input.checked = selected.includes(roleIds[index]);
      });
    } catch {
      // Leave the unchecked defaults in place if saved data cannot be read.
    }
  }

  function updateRoles() {
    const selected = roleIds.filter((id, index) => inputs[index].checked);
    const share = selected.reduce((total, id) => total + shares[id], 0);

    roleIds.forEach((id, index) => {
      const active = inputs[index].checked;
      document.getElementById(`${id}-card`).classList.toggle('is-selected', active);
      document.getElementById(`${id}-segment`).classList.toggle('is-selected', active);
      document.getElementById(`${id}-legend`).classList.toggle('is-selected', active);
      document.getElementById(`${id}-details`).hidden = !active;
      inputs[index].setAttribute('aria-expanded', String(active));
      document.getElementById(`${id}-state`).textContent = active ? 'Selected' : 'Not selected';
    });

    const summary = selected.length === 0
      ? 'Select a role to explore your allocation.'
      : `${share}% of contract earnings allocated to your selected ${selected.length === 1 ? 'role' : 'roles'}.`;

    document.getElementById('share-value').textContent = `${share}%`;
    document.getElementById('share-caption').textContent = selected.length === 0 ? 'Select your roles' : 'Your role allocation';
    document.getElementById('share-summary').textContent = summary;
    document.getElementById('chart-description').textContent =
      `New and expanded work allocates Sales 25%, Consultancy 50%, and WyrmTech 25%. Renewals use a separate 5% Sales incentive. ${summary}`;
  }

  inputs.forEach(input => input.addEventListener('change', () => {
    saveRoles();
    updateRoles();
  }));
  window.addEventListener('pageshow', updateRoles);
  restoreRoles();
  updateRoles();
})();
