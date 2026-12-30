FROM nixos/nix:latest AS builder

ENV BUN_INSTALL_CACHE_DIR=/root/.cache/bun

RUN echo "experimental-features = nix-command flakes" >> /etc/nix/nix.conf

WORKDIR /shoebill
COPY flake.nix flake.lock ./
RUN nix develop .#prod -c true

COPY . .

RUN --mount=type=cache,id=shoebill-bun-cache,target=/root/.cache/bun \
    nix develop .#prod -c bun install -p --frozen-lockfile

WORKDIR /shoebill/apps/sockets
RUN nix develop .#prod -c bun build src/main.ts \
    --target=bun \
    --outfile=dist/main.js

FROM oven/bun:1.4.5-slim

WORKDIR /app

COPY --from=builder /shoebill/apps/sockets/dist/main.js ./main.js

CMD ["bun", "run", "./main.js"]
