import type { MiddlewareHandler } from "hono";
import { type JWTPayload, jwtVerify, SignJWT } from "jose";

const ALGORITHM = "HS256";
const encoder = new TextEncoder();

async function mintJwt({
  payload,
  secret,
  issuer,
  subject,
  audience,
  expiresIn,
}: {
  payload: JWTPayload;
  secret: string;
  issuer: string;
  subject: string;
  audience: string;
  expiresIn?: string | number | Date;
}): Promise<string> {
  if (!expiresIn) {
    expiresIn = "15m";
  }
  return new SignJWT(payload)
    .setProtectedHeader({ alg: ALGORITHM })
    .setSubject(subject)
    .setIssuedAt()
    .setIssuer(issuer)
    .setAudience(audience)
    .setExpirationTime(expiresIn)
    .sign(encoder.encode(secret));
}

async function verifyJwt(
  token: string,
  secret: string,
  issuer: string,
  audience: string,
): Promise<JWTPayload> {
  const { payload } = await jwtVerify(token, encoder.encode(secret), {
    algorithms: [ALGORITHM],
    audience: audience,
    issuer: issuer,
  });
  return payload;
}

function jwt(): MiddlewareHandler {
  return async (c, next) => {};
}

export { mintJwt, verifyJwt };
