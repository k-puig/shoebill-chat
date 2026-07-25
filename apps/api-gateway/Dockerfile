FROM nixos/nix:latest AS builder

RUN echo "experimental-features = nix-command flakes" >> /etc/nix/nix.conf

WORKDIR /shoebill
COPY flake.nix flake.lock ./
COPY apps/api-gateway ./apps/api-gateway

WORKDIR /shoebill/apps/api-gateway
RUN nix develop .#prod -c deno compile \
    --allow-net \
    --allow-env \
    --output shoebill-api \
    src/main.ts

FROM debian:trixie-slim

COPY --from=builder /shoebill/apps/api-gateway/shoebill-api /usr/local/bin/shoebill-api

CMD ["/usr/local/bin/shoebill-api"]
