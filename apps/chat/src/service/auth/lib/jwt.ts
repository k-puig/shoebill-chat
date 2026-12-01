import { type JWTPayload, jwtVerify, SignJWT } from "jose";

const ALGORITHM = "HS256";
const encoder = new TextEncoder();

async function mintJwt(
  payload: JWTPayload,
  secret: string,
  subject: string,
  expiresIn: string | number = "15m",
): Promise<string> {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: ALGORITHM })
    .setSubject(subject)
    .setIssuedAt()
    .setExpirationTime(expiresIn)
    .sign(encoder.encode(secret));
}

async function verifyJwt(token: string, secret: string): Promise<JWTPayload> {
  const { payload } = await jwtVerify(token, encoder.encode(secret), {
    algorithms: [ALGORITHM],
  });
  return payload;
}

export { mintJwt, verifyJwt };
