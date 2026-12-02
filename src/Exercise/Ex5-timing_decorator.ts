export function Timing(
  originalMethod: (...args: any[]) => any,
  context: ClassMethodDecoratorContext,
) {
  return async function (this: unknown, ...args: any[]) {
    const start = Date.now();
    const result = await originalMethod.apply(this, args);
    console.log(`${String(context.name)}: ${Date.now() - start}ms`);
    return result;
  };
}
class UserService {
  @Timing
  async getUsers() {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return ["Ali", "Ahmad", "Mohammad"];
  }
}

// const service = new UserService();

// service.getUsers().then(console.log);
