FROM nixos/nix:latest AS builder

ENV DENO_DIR=/root/.cache/deno

RUN echo "experimental-features = nix-command flakes" >> /etc/nix/nix.conf

WORKDIR /shoebill
COPY flake.nix flake.lock ./
RUN nix develop .#prod -c true

COPY apps/sockets ./apps/sockets

WORKDIR /shoebill/apps/sockets
RUN --mount=type=cache,id=shoebill-sockets-deno,target=/root/.cache/deno \
    nix develop .#prod -c deno compile \
    --allow-net \
    --allow-env \
    --output shoebill-sockets \
    src/main.ts

FROM debian:trixie-slim

COPY --from=builder /shoebill/apps/sockets/shoebill-sockets /usr/local/bin/shoebill-sockets

CMD ["/usr/local/bin/shoebill-sockets"]
