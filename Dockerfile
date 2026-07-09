FROM nixos/nix:latest

RUN echo "experimental-features = nix-command flakes" >> /etc/nix/nix.conf

WORKDIR /shoebill
COPY ./. /shoebill

RUN nix build .

CMD [ "/shoebill/result/bin/shoebill-api" ]
