async function hashPassword(password: string): Promise<string> {
  return Bun.password.hash(password);
}

async function verifyPassword(
  digest: string,
  password: string,
): Promise<boolean> {
  return Bun.password.verify(password, digest);
}

export { hashPassword, verifyPassword };
