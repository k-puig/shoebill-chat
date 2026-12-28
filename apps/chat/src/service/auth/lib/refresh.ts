async function generateSecureRandomToken(): Promise<string> {
  const bytes = new Uint8Array(64); // 512 bits
  crypto.getRandomValues(bytes);

  const token: string = bytes.toBase64();
  return token;
}

export { generateSecureRandomToken };
