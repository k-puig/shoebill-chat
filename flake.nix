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
        desktopDeps = [
          pkgs.libx11
          pkgs.libxi
          pkgs.gtk3
          pkgs.cairo
          pkgs.glib
          pkgs.nspr
          pkgs.nss
          pkgs.atk
          pkgs.dbus
          pkgs.cups
          pkgs.libxcomposite
          pkgs.libxdamage
          pkgs.libxext
          pkgs.libxfixes
          pkgs.libxrandr
          pkgs.libgbm
          pkgs.expat
          pkgs.libxcb
          pkgs.libxkbcommon
          pkgs.pango
          pkgs.udev
          pkgs.alsa-lib
          pkgs.libGL
          pkgs.webkitgtk_4_1
          pkgs.libsoup_3
        ];
      in
      {
        # Dev shells
        devShells = {
          default = pkgs.mkShell {
            buildInputs = [
              pkgs.deno
              pkgs.valkey
              pkgs.postgresql

              pkgs.nil
              pkgs.nixd
              pkgs.nginx-language-server
            ]
            ++ desktopDeps;

            shellHook = ''
              export LD_LIBRARY_PATH="${pkgs.lib.makeLibraryPath desktopDeps}:$LD_LIBRARY_PATH";
            '';
          };

          prod = pkgs.mkShell {
            buildInputs = with pkgs; [ deno ];
          };
        };
      }
    );
}
