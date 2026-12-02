import { Timing } from "../Exercise/Ex5-timing_decorator";
describe("Timing Decorator", () => {
  it("should execute the method and print execution time", async () => {
    const consoleSpy = jest.spyOn(console, "log").mockImplementation();

    class TestService {
      @Timing
      async getData() {
        return "Hello";
      }
    }

    const service = new TestService();

    const result = await service.getData();

    expect(result).toBe("Hello");
    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringMatching(/getData: \d+ms/),
    );

    consoleSpy.mockRestore();
  });
});
