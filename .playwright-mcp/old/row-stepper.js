/*
 * row-stepper.js
 * Turns the formula row being edited into the marked row with large minus and plus buttons.
 * Also shows when a − or + button, here or in a .counter, has reached its limit.
 * Usage: load after i18n.js. Applies to every .form-row and .acc-head that holds an editable number field.
 */
(() => {
  const ROW = '.form-row, .acc-head';
  const EDITABLE = 'input[type="number"]:not([readonly])';
  const isTouch = matchMedia('(pointer: coarse)');
  const stepper = document.createElement('div');
  stepper.className = 'stepper';
  stepper.innerHTML = '<button type="button" data-direction="-1"></button><button type="button" data-direction="1"></button>';
  let markedRow = null, isPointerDown = false;

  function editableField(row) {
    return row?.querySelector('.counter') ? null : row?.querySelector(EDITABLE);
  }

  function gramStep(grams) {
    if (grams >= 100) return 10;
    return grams >= 10 ? 1 : 0.1;
  }

  function showLimits(field, [minusButton, plusButton]) {
    minusButton.ariaDisabled = field.min !== '' && Number(field.value) <= Number(field.min);
    plusButton.ariaDisabled = field.max !== '' && Number(field.value) >= Number(field.max);
  }

  function showCounterLimits() {
    for (const counter of document.querySelectorAll('.counter')) {
      showLimits(counter.querySelector('input'), counter.querySelectorAll('button'));
    }
  }

  const stepOf = field => Number(field.step) || gramStep(Number(field.value));

  function labelButtons(field) {
    const rowName = markedRow.querySelector('label, .form-label-text, .acc-header-left').textContent.trim();
    const unit = field.nextElementSibling?.textContent ?? '';
    const amount = i18n.decimal(`${stepOf(field)} ${unit}`).trim();
    for (const button of stepper.children) {
      button.textContent = `${button.dataset.direction === '1' ? '+' : '−'} ${amount}`;
      button.setAttribute('aria-label', `${button.textContent} ${rowName}`);
    }
    showLimits(field, stepper.children);
  }

  function markRow(row) {
    if (row === markedRow && stepper.parentElement === row) return;
    const topBefore = row.getBoundingClientRect().top;
    markedRow?.classList.remove('is-editing');
    markedRow = row;
    row.classList.add('is-editing');
    row.append(stepper);
    labelButtons(editableField(row));
    scrollBy({ top: row.getBoundingClientRect().top - topBefore, behavior: 'instant' });
    stepper.scrollIntoView({ block: 'nearest' });
  }

  function stepField(direction) {
    const field = editableField(markedRow);
    const minimum = field.min === '' ? -Infinity : Number(field.min);
    const maximum = field.max === '' ? Infinity : Number(field.max);
    const next = Number(field.value) + direction * stepOf(field);
    field.value = +Math.min(maximum, Math.max(minimum, next)).toFixed(2);
    field.dispatchEvent(new Event('input', { bubbles: true }));
    labelButtons(field);
  }

  function unmarkRow() {
    markedRow?.classList.remove('is-editing');
    markedRow = null;
    stepper.remove();
  }

  stepper.addEventListener('click', ({ target }) => stepField(Number(target.closest('button').dataset.direction)));

  document.addEventListener('pointerdown', () => { isPointerDown = true; });
  for (const release of ['pointerup', 'pointercancel']) {
    document.addEventListener(release, () => { isPointerDown = false; });
  }

  document.addEventListener('mousedown', event => {
    const row = event.target.closest(ROW);
    const isFirstTap = isTouch.matches && event.target.matches(EDITABLE) && editableField(row) && row !== markedRow;
    if (isFirstTap) event.preventDefault();
  });

  function unmarkLockedRow() {
    if (markedRow && !editableField(markedRow)) unmarkRow();
  }

  document.addEventListener('change', unmarkLockedRow);

  document.addEventListener('click', event => {
    const { target } = event;
    unmarkLockedRow();
    showCounterLimits();
    if (target.closest('button, select, .counter')) return;
    const row = target.closest(ROW);
    if (!editableField(row)) return unmarkRow();
    if (isTouch.matches && target.closest('label')) event.preventDefault();
    markRow(row);
  });

  document.addEventListener('focusin', ({ target }) => {
    const row = target.closest(ROW);
    if (!isPointerDown && target.matches(EDITABLE) && editableField(row)) markRow(row);
  });

  document.addEventListener('DOMContentLoaded', showCounterLimits);

  document.addEventListener('input', ({ target }) => {
    showCounterLimits();
    if (markedRow && target === editableField(markedRow)) labelButtons(target);
  });

  document.addEventListener('langchange', () => {
    if (markedRow?.isConnected) labelButtons(editableField(markedRow));
  });
})();
