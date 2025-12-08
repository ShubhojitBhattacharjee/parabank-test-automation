import { User } from '../types/User';

export class TestDataGenerator {
  static generateRandomUser(): User {
    const timestamp = Date.now();
    const randomNum = Math.floor(Math.random() * 1000);
    
    return {
      firstName: `Test${randomNum}`,
      lastName: `User${randomNum}`,
      address: `${randomNum} Test Street`,
      city: 'TestCity',
      state: 'TestState',
      zipCode: '12345',
      phoneNumber: '555-123-4567',
      ssn: '123-45-6789',
      username: `test${timestamp}`,
      password: 'TestPass123!'
    };
  }

  static generateRandomAmount(): string {
    return (Math.random() * 1000 + 100).toFixed(2);
  }

  static generatePayeeData() {
    const randomNum = Math.floor(Math.random() * 10000);
    return {
      name: `Payee${randomNum}`,
      address: `${randomNum} Main St`,
      city: `City${randomNum}`,
      state: `State${randomNum}`,
      zipCode: `${10000 + randomNum}`,
      phone: `555-${String(randomNum).padStart(7, '0')}`,
      account: `${randomNum}`
    };
  }
}