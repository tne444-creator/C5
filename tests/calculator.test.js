import { describe, it, expect, beforeEach } from 'vitest';
import { Calculator } from '../src/calculator.js';

describe('Calculator', () => {
  let calculator;

  beforeEach(() => {
    calculator = new Calculator();
  });

  describe('add', () => {
    it('складывает два положительных числа', () => {
      expect(calculator.add(2, 3)).toBe(5);
    });

    it('складывает отрицательные числа', () => {
      expect(calculator.add(-4, -6)).toBe(-10);
    });

    it('складывает положительное и отрицательное число', () => {
      expect(calculator.add(10, -3)).toBe(7);
    });

    it('складывает дробные числа', () => {
      expect(calculator.add(0.1, 0.2)).toBeCloseTo(0.3);
    });

    it('возвращает второй операнд при сложении с нулём', () => {
      expect(calculator.add(0, 42)).toBe(42);
    });

    it('выбрасывает ошибку при нечисловом первом аргументе', () => {
      expect(() => calculator.add('2', 3)).toThrow('Аргументы должны быть числами');
    });

    it('выбрасывает ошибку при нечисловом втором аргументе', () => {
      expect(() => calculator.add(2, null)).toThrow('Аргументы должны быть числами');
    });

    it('выбрасывает ошибку при NaN в аргументах', () => {
      expect(() => calculator.add(NaN, 1)).toThrow('Аргументы не могут быть NaN');
    });
  });

  describe('subtract', () => {
    it('вычитает два положительных числа', () => {
      expect(calculator.subtract(10, 4)).toBe(6);
    });

    it('возвращает отрицательный результат', () => {
      expect(calculator.subtract(3, 8)).toBe(-5);
    });

    it('вычитает отрицательное число (эквивалент сложения)', () => {
      expect(calculator.subtract(5, -3)).toBe(8);
    });

    it('вычитает дробные числа', () => {
      expect(calculator.subtract(1.5, 0.5)).toBeCloseTo(1);
    });

    it('возвращает ноль при вычитании одинаковых чисел', () => {
      expect(calculator.subtract(7, 7)).toBe(0);
    });

    it('выбрасывает ошибку при undefined в аргументах', () => {
      expect(() => calculator.subtract(undefined, 5)).toThrow('Аргументы должны быть числами');
    });

    it('выбрасывает ошибку при NaN в аргументах', () => {
      expect(() => calculator.subtract(5, NaN)).toThrow('Аргументы не могут быть NaN');
    });
  });

  describe('multiply', () => {
    it('умножает два положительных числа', () => {
      expect(calculator.multiply(4, 5)).toBe(20);
    });

    it('умножает на ноль', () => {
      expect(calculator.multiply(100, 0)).toBe(0);
    });

    it('умножает отрицательные числа', () => {
      expect(calculator.multiply(-3, -4)).toBe(12);
    });

    it('умножает положительное на отрицательное', () => {
      expect(calculator.multiply(6, -2)).toBe(-12);
    });

    it('умножает дробные числа', () => {
      expect(calculator.multiply(0.5, 0.4)).toBeCloseTo(0.2);
    });

    it('выбрасывает ошибку при строковом аргументе', () => {
      expect(() => calculator.multiply('3', 4)).toThrow('Аргументы должны быть числами');
    });

    it('выбрасывает ошибку при NaN в аргументах', () => {
      expect(() => calculator.multiply(NaN, 2)).toThrow('Аргументы не могут быть NaN');
    });
  });

  describe('divide', () => {
    it('делит два положительных числа', () => {
      expect(calculator.divide(10, 2)).toBe(5);
    });

    it('делит с дробным результатом', () => {
      expect(calculator.divide(7, 2)).toBe(3.5);
    });

    it('делит отрицательное на положительное', () => {
      expect(calculator.divide(-8, 4)).toBe(-2);
    });

    it('делит отрицательное на отрицательное', () => {
      expect(calculator.divide(-9, -3)).toBe(3);
    });

    it('делит ноль на число', () => {
      expect(calculator.divide(0, 5)).toBe(0);
    });

    it('выбрасывает ошибку при делении на ноль', () => {
      expect(() => calculator.divide(10, 0)).toThrow('Деление на ноль невозможно');
    });

    it('выбрасывает ошибку при делении на ноль с отрицательным делимым', () => {
      expect(() => calculator.divide(-5, 0)).toThrow('Деление на ноль невозможно');
    });

    it('выбрасывает ошибку при нечисловом аргументе', () => {
      expect(() => calculator.divide(10, '2')).toThrow('Аргументы должны быть числами');
    });

    it('выбрасывает ошибку при NaN в аргументах', () => {
      expect(() => calculator.divide(NaN, 2)).toThrow('Аргументы не могут быть NaN');
    });
  });
});
