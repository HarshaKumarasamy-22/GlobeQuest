import {
  validateLoginInput,
  validateRegisterInput,
} from '../utils/validation';

describe('Auth validation rules', () => {
  describe('validateLoginInput', () => {
    it('rejects empty identifier and empty password', () => {
      const result = validateLoginInput({ identifier: '', password: '' });
      expect(result.success).toBe(false);
    });

    it('rejects malformed email address and short password', () => {
      const result = validateLoginInput({
        identifier: 'invalid@domain',
        password: '123',
      });
      expect(result.success).toBe(false);
    });

    it('accepts valid username and password', () => {
      const result = validateLoginInput({
        identifier: 'emilys',
        password: 'emilyspass',
      });
      expect(result.success).toBe(true);
    });

    it('accepts valid email and password', () => {
      const result = validateLoginInput({
        identifier: 'emily@example.com',
        password: 'password123',
      });
      expect(result.success).toBe(true);
    });
  });

  describe('validateRegisterInput', () => {
    it('rejects mismatched passwords', () => {
      const result = validateRegisterInput({
        firstName: 'Harsha',
        lastName: 'Kumar',
        username: 'harsha22',
        email: 'harsha@example.com',
        password: 'password123',
        confirmPassword: 'password456',
      });
      expect(result.success).toBe(false);
    });

    it('accepts complete valid registration details', () => {
      const result = validateRegisterInput({
        firstName: 'Harsha',
        lastName: 'Kumar',
        username: 'harsha22',
        email: 'harsha@example.com',
        password: 'password123',
        confirmPassword: 'password123',
      });
      expect(result.success).toBe(true);
    });
  });
});
