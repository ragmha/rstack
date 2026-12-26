const RETRIES = 3;
const FIRST_WAIT_MS = 100;

export async function deliver(send, wait) {
  for (let attempt = 0; ; attempt += 1) {
    const { status } = await send();
    if (status < 400) return { delivered: true, attempts: attempt + 1 };
    if (status < 500 || attempt === RETRIES) return { delivered: false, attempts: attempt + 1 };
    await wait(FIRST_WAIT_MS * 2 ** attempt);
  }
}
