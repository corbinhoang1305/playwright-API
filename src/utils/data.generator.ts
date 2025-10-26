import { faker } from '@faker-js/faker';
import { CreateUserRequest, CreateProductRequest } from '../types/api.types';

export class DataGenerator {
  static generateUser(): CreateUserRequest {
    return {
      email: faker.internet.email(),
      name: faker.person.fullName(),
      password: faker.internet.password({ length: 12 }),
      role: faker.helpers.arrayElement(['admin', 'user']),
    };
  }

  static generateProduct(): CreateProductRequest {
    return {
      name: faker.commerce.productName(),
      description: faker.commerce.productDescription(),
      price: parseFloat(faker.commerce.price({ min: 10, max: 1000 })),
      category: faker.commerce.department(),
      inStock: faker.datatype.boolean(),
    };
  }

  static generateValidEmail(): string {
    return faker.internet.email();
  }

  static generateInvalidEmail(): string {
    return faker.lorem.word();
  }

  static generateStrongPassword(): string {
    return faker.internet.password({ 
      length: 12, 
      pattern: /[A-Za-z0-9!@#$%^&*]/ 
    });
  }

  static generateWeakPassword(): string {
    return faker.internet.password({ length: 4 });
  }

  static generateRandomString(length: number = 10): string {
    return faker.string.alphanumeric(length);
  }

  static generateRandomNumber(min: number = 1, max: number = 1000): number {
    return faker.number.int({ min, max });
  }

  static generateDateInPast(days: number = 30): string {
    return faker.date.past({ days }).toISOString();
  }

  static generateDateInFuture(days: number = 30): string {
    return faker.date.future({ days }).toISOString();
  }

  static generatePhoneNumber(): string {
    return faker.phone.number();
  }

  static generateAddress(): string {
    return faker.location.streetAddress();
  }

  static generateCompanyName(): string {
    return faker.company.name();
  }

  static generateJobTitle(): string {
    return faker.person.jobTitle();
  }
}
