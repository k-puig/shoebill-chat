async function hash(password: string): Promise<string> {
  return Bun.password.hash(password);
}

async function verify(digest: string, password: string): Promise<boolean> {
  return Bun.password.verify(password, digest);
}

export { hash, verify };
