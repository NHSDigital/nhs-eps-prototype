export const toggleAttribute = (element, attr) => {
  // Return without error if element or attr are missing
  if (!element || !attr) return;
  // Toggle attribute value. Treat no existing attr same as when set to false
  const value = (element.getAttribute(attr) === 'true') ? 'false' : 'true';
  element.setAttribute(attr, value);
};
export const toggleConditionalInput = (input, className) => {
  // Return without error if input or class are missing
  if (!input || !className) return;
  // If the input has conditional content it had a data-aria-controls attribute
  const conditionalId = input.getAttribute('aria-controls');
  if (conditionalId) {
    // Get the conditional element from the input data-aria-controls attribute
    const conditionalElement = document.getElementById(conditionalId);
    if (conditionalElement) {
      conditionalElement.classList.toggle(className);
      toggleAttribute(input, 'aria-expanded');
    }
  }
};

/**
 * Toggle a toggle a class on conditional content for an input based on checked state
 * @param {HTMLElement} input input element
 * @param {string} className class to toggle
 */

/**
 * Handle menu show and hide for mobile
 */
export default () => {
  const toggleButton = document.querySelector('.masthead .nhsuk-header__menu-toggle') || document.querySelector('#toggle-menu');
  const closeButton = document.querySelector('.masthead .nhsuk-header__navigation-close') || document.querySelector('#close-menu');
  const nav = document.querySelector('#header-navigation');

  if (toggleButton && closeButton && nav) {
    const desktop = window.matchMedia('(min-width: 61.875em)');
    const setOpen = (open) => {
      toggleButton.setAttribute('aria-expanded', String(open));
      toggleButton.classList.toggle('is-active', open);
      nav.classList.toggle('js-show', open);
    };

    toggleButton.addEventListener('click', () => {
      setOpen(toggleButton.getAttribute('aria-expanded') !== 'true');
    });

    closeButton.addEventListener('click', () => {
      setOpen(false);
      toggleButton.focus();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && toggleButton.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggleButton.focus();
      }
    });

    desktop.addEventListener('change', (event) => {
      if (event.matches) setOpen(false);
    });
  }
};