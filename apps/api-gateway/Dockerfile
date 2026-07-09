FROM nixos/nix:latest AS builder

RUN echo "experimental-features = nix-command flakes" >> /etc/nix/nix.conf

COPY ./. /shoebill
WORKDIR /shoebill

RUN nix build .

RUN mkdir -p /runtime/nix/store /runtime/tmp \
 && chmod 1777 /runtime/tmp \
 && cp /shoebill/result/bin/shoebill-api /runtime/shoebill-api \
 && nix path-info -r /shoebill/result \
    | while read -r path; do \
        cp -a "$path" /runtime/nix/store/; \
      done

FROM scratch

WORKDIR /

COPY --from=builder /runtime /

CMD [ "/shoebill-api" ]
