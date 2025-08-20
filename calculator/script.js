    let inputString = '';
    const buttons = document.querySelectorAll('.button');
    const inputField = document.querySelector('input');

    buttons.forEach(button => {
      button.addEventListener('click', e => {
        const value = e.target.textContent;

        if (value === 'C') {
          inputString = '';
        } else if (value === '=') {
          try {
            inputString = inputString.replace(/x/g, '*'); // Optional fix if using 'x'
            inputString = String(new Function('return ' + inputString)());
          } catch {
            inputString = 'Error';
          }
        } else {
          inputString += value;
        }

        inputField.value = inputString;
      });
    });


