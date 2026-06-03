const limitInput = document.getElementById('limitInput');
const generateButton = document.getElementById('generateButton');
const output = document.getElementById('output');

function fizzBuzz(number) {
  if (number % 3 === 0 && number % 5 === 0) {
    return 'FizzBuzz';
  }

  if (number % 3 === 0) {
    return 'Fizz';
  }

  if (number % 5 === 0) {
    return 'Buzz';
  }

  return number.toString();
}

function getClassName(value) {
  if (value === 'FizzBuzz') {
    return 'fizzbuzz';
  }

  if (value === 'Fizz') {
    return 'fizz';
  }

  if (value === 'Buzz') {
    return 'buzz';
  }

  return '';
}

function generateFizzBuzz() {
  const limit = Number(limitInput.value);

  output.innerHTML = '';

  if (!limit || limit < 1) {
    output.textContent = 'Please enter a number greater than 0.';
    return;
  }

  for (let i = 1; i <= limit; i++) {
    const value = fizzBuzz(i);

    const item = document.createElement('div');
    item.className = `item ${getClassName(value)}`;
    item.textContent = value;

    output.appendChild(item);
  }
}