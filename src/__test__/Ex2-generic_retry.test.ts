import { retry } from "../Exercise/Ex2-generic_retry";

describe("retry", () => {
  it("should return the result if the function succeeds", async () => {
    const fn = jest.fn().mockResolvedValue("Mohammad");

    const result = await retry(fn, 3, 0);

    expect(result).toBe("Mohammad");
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it("should retry if the function fails, then succeeds", async () => {
    const fn = jest
      .fn()
      .mockRejectedValueOnce(new Error("Failed"))
      .mockRejectedValueOnce(new Error("Failed"))
      .mockResolvedValue("Mohammad");

    const result = await retry(fn, 3, 0);

    expect(result).toBe("Mohammad");
    expect(fn).toHaveBeenCalledTimes(3);
  });

  it("should throw an error if all attempts fail", async () => {
    const fn = jest.fn().mockRejectedValue(new Error("Failed"));

    await expect(retry(fn, 3, 0)).rejects.toThrow("Failed");

    expect(fn).toHaveBeenCalledTimes(3);
  });

  it("should throw an error if attempts is less than 1", async () => {
    const fn = jest.fn();

    await expect(retry(fn, 0, 0)).rejects.toThrow(
      "Attempts must be at least 1",
    );

    expect(fn).not.toHaveBeenCalled();
  });
});
