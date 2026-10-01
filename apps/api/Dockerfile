FROM nixos/nix:latest AS builder

ENV DENO_DIR=/root/.cache/deno

RUN echo "experimental-features = nix-command flakes" >> /etc/nix/nix.conf

WORKDIR /shoebill
COPY flake.nix flake.lock ./
RUN nix develop .#prod -c true

COPY apps/api ./apps/api

WORKDIR /shoebill/apps/api
RUN --mount=type=cache,id=shoebill-api-deno,target=/root/.cache/deno \
    nix develop .#prod -c deno compile \
    --allow-net \
    --allow-env \
    --output shoebill-api \
    src/main.ts

FROM debian:trixie-slim

COPY --from=builder /shoebill/apps/api/shoebill-api /usr/local/bin/shoebill-api

CMD ["/usr/local/bin/shoebill-api"]
