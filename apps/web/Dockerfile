FROM nixos/nix:latest AS builder

ENV DENO_DIR=/root/.cache/deno

RUN echo "experimental-features = nix-command flakes" >> /etc/nix/nix.conf

WORKDIR /shoebill
COPY flake.nix flake.lock ./
RUN nix develop .#prod -c true

COPY . /shoebill

WORKDIR /shoebill/apps/web

RUN --mount=type=cache,id=shoebill-web-deno,target=/root/.cache/deno \
    nix develop .#prod -c deno run build

FROM nginx:alpine

COPY /apps/web/nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=builder /shoebill/apps/web/dist /usr/share/nginx/html

EXPOSE 80
CMD [ "nginx", "-g", "daemon off;" ]
