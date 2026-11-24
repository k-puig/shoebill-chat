import * as argon2 from "argon2";

async function hash(password: string): Promise<string> {
  return argon2.hash(password);
}

async function verify(
  digest: string,
  password: string,
): Promise<boolean> {
  return argon2.verify(digest, password);
}

export { hash, verify };
