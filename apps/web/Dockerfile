FROM nixos/nix:latest AS builder

ENV BUN_INSTALL_CACHE_DIR=/root/.cache/bun

RUN echo "experimental-features = nix-command flakes" >> /etc/nix/nix.conf

WORKDIR /shoebill
COPY flake.nix flake.lock ./
RUN nix develop .#prod -c true

COPY . /shoebill

RUN --mount=type=cache,id=shoebill-bun-cache,target=/root/.cache/bun \
    nix develop .#prod -c bun install -p --frozen-lockfile

WORKDIR /shoebill/apps/web

RUN nix develop .#prod -c bun run build

FROM nginx:alpine

COPY /apps/web/nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=builder /shoebill/apps/web/dist /usr/share/nginx/html

EXPOSE 80
CMD [ "nginx", "-g", "daemon off;" ]
