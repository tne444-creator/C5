export class Calculator {
  add(a, b) {
    this.#validateOperands(a, b);
    return a + b;
  }

  subtract(a, b) {
    this.#validateOperands(a, b);
    return a - b;
  }

  multiply(a, b) {
    this.#validateOperands(a, b);
    return a * b;
  }

  divide(a, b) {
    this.#validateOperands(a, b);
    if (b === 0) {
      throw new Error('Деление на ноль невозможно');
    }
    return a / b;
  }

  #validateOperands(a, b) {
    if (typeof a !== 'number' || typeof b !== 'number') {
      throw new Error('Аргументы должны быть числами');
    }
    if (Number.isNaN(a) || Number.isNaN(b)) {
      throw new Error('Аргументы не могут быть NaN');
    }
  }
}
