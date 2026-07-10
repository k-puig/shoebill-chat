FROM nixos/nix:latest AS builder

RUN echo "experimental-features = nix-command flakes" >> /etc/nix/nix.conf

COPY . /shoebill

WORKDIR /shoebill/apps/web

RUN nix develop .#prod -c deno run build

FROM nginx:alpine

COPY /apps/web/nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=builder /shoebill/apps/web/dist /usr/share/nginx/html

EXPOSE 80
CMD [ "nginx", "-g", "daemon off;" ]
