function delay(time: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, time);
  });
}

export async function retry<T>(
  fn: () => Promise<T>,
  attempts: number,
  backoff: number,
): Promise<T> {
  if (attempts < 1) {
    throw new Error("Attempts must be at least 1");
  }
  let lastError: unknown;
  
  for (let attempt = 1; attempt <= attempts; attempt++) {
    console.log(`Attempt ${attempt} started`);

    try {
      const result = await fn();
      console.log(`Attempt ${attempt} succeeded`);

      return result;
    } catch (error) {
      lastError = error;
      console.log(`Attempt ${attempt} failed:`, error);
      if (attempt < attempts) {
        await delay(backoff);
      }
    }
  }

  throw lastError;
}

let requestCount = 0;

async function getUser(): Promise<string> {
  requestCount++;
  console.log(`Executing request #${requestCount}`);
  if (requestCount < 3) {
    throw new Error(`Request ${requestCount} failed`);
  }
  return "Mohammad";
}




async function main() {
  try {
    const result = await retry(getUser, 3, 500);
    console.log("Final result:", result);
  } catch (error) {
    console.log("All attempts failed:", error);
  }
}
main();
