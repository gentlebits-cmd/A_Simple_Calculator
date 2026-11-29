const display = document.querySelector('input');
const buttons = document.querySelectorAll('button');

let current = '';

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const value = btn.textContent.trim();

    if (value === 'Ac') {
      current = '';
    } else if (value === 'DEL') {
      current = current.slice(0, -1);
    } else if (value === '=') {

      if ( current === ''){
        display.value = '';
        return;
      }
      try {
        current = String(eval(current));
      } catch {
        current = 'Error';
      }
    } else {
      current += value;
    }

    display.value = current;
  });
});