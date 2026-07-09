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
          buildInputs = [
            pkgs.deno
            pkgs.deno.denort
          ];

          dontStrip = true;

          buildPhase = ''
            runHook prebuild

            cd apps/api-gateway
            DENORT_BIN=${pkgs.deno.denort}/bin/denort deno compile \
                --allow-net \
                --allow-env \
                --output=shoebill-api \
                src/main.ts

            runHook postBuild
          '';

          installPhase = ''
            runHook preInstall

            mkdir -p $out/bin
            cp shoebill-api $out/bin/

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
