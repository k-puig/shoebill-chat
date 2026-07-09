{
  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    flake-utils.url = "github:numtide/flake-utils";
  };

  outputs =
    {
      self,
      nixpkgs,
      flake-utils,
    }:
    flake-utils.lib.eachDefaultSystem (
      system:
      let
        pkgs = nixpkgs.legacyPackages.${system};
      in
      {
        # Dev shell
        devShell = pkgs.mkShell {
          buildInputs = with pkgs; [
            deno
            postgresql
            nil
            nixd
          ];
        };

        # Shoebill packages
        packages.default = pkgs.stdenv.mkDerivation {
          pname = "shoebill-pkg";
          version = "0.0.1";
          src = ./.;
          buildInputs = with pkgs; [
            deno
            deno.denort
          ];

          dontStrip = true;

          buildPhase = ''
            runHook prebuild

            export DENORT_BIN=${pkgs.deno.denort}/bin/denort

            cd apps/api-gateway
            deno compile \
                --allow-net \
                --allow-env \
                --output=shoebill-api \
                src/main.ts

            cd ../..

            runHook postBuild
          '';

          installPhase = ''
            runHook preInstall

            mkdir -p $out/bin
            cp apps/api-gateway/shoebill-api $out/bin/

            runHook postInstall
          '';

          HOME = "$TMPDIR";
        };

        # Shoebill apps
        apps.default = {
          type = "app";
          program = "${self.packages.${system}.default}/bin/shoebill-api";
        };
      }
    );
}
