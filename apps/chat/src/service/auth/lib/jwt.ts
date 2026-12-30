import type { Handler } from "hono";
import { defineMiddleware } from "hono/handler";
import { type JWTPayload, jwtVerify, SignJWT } from "jose";
import { JOSEError } from "jose/errors";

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

type JwtVariables = { Variables: { verifiedJwt: JWTPayload } };

function jwtMiddleware(
  secret: string,
  issuer: string,
  audience: string,
): Handler<JwtVariables> {
  return defineMiddleware<JwtVariables>(async (c, next) => {
    const auth = c.req.header("Authorization");
    if (!auth) {
      return c.json({ message: "no auth provided" }, 401);
    }
    try {
      const bearerScheme = "bearer";
      if (
        auth.length <= bearerScheme.length ||
        !auth.toLowerCase().startsWith(bearerScheme)
      ) {
        return c.json({ message: "not bearer" }, 401);
      }

      const untrimmedBearerValue = auth
        .substring(bearerScheme.length)
        .trimEnd();
      const lastSpaceIndex = untrimmedBearerValue.lastIndexOf(" ");
      if (
        lastSpaceIndex < 0 ||
        lastSpaceIndex === untrimmedBearerValue.length - 1
      ) {
        return c.json({ message: "not bearer" }, 401);
      }

      const unverifiedJwt = untrimmedBearerValue.substring(lastSpaceIndex + 1);

      const jwt = await verifyJwt(unverifiedJwt, secret, issuer, audience);
      c.set("verifiedJwt", jwt);
      await next();
      return;
    } catch (e) {
      if (e instanceof JOSEError)
        return c.json({ message: "invalid jwt provided" }, 401);
      else {
        throw e;
      }
    }
  });
}

export { mintJwt, verifyJwt, jwtMiddleware };
