// Increase timeout for database operations
jest.setTimeout(10000);

// Suppress console.log during tests
const originalLog = console.log;
beforeAll(() => {
  console.log = jest.fn();
});

afterAll(() => {
  console.log = originalLog;
}); 