let
  host = baseNameOf ./.;
in
{
  flake.modules.nixos.${host}.services.zerotierone.enable = true;
}
