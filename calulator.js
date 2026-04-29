process.stdin.on('data', (input) => {

  const userInput = input.toString().trim();

  if (userInput.length !== 3) {
    console.log('Please provide input in the format: number operator number, no spaces (e.g., 5+3).');
    process.exit(1);
  }

  const [a, operation, b] = userInput;
  const num1 = parseFloat(a);
  const num2 = parseFloat(b);

  if (isNaN(num1) || isNaN(num2)) {
    console.log('Please provide two numbers.');
    process.exit(1);
  }

  if (!['+', '-', '*', '/'].includes(operation)) {
    console.log('Please provide a valid operator (+, -, *, /).');

    process.exit(1);
  }

  if (operation === '/' && num2 === 0) {
    console.log('Cannot divide by zero.');
    process.exit(1);
  }

  switch (operation) {
    case '+': console.log(num1 + num2); break;
    case '-': console.log(num1 - num2); break;
    case '*': console.log(num1 * num2); break;
    case '/': console.log(num1 / num2); break;
  }

  process.exit(0);

});