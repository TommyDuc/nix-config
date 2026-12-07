let
  host = baseNameOf ./.;
in
{
  flake.modules.homeManager.${host}.desktop.haruna.enable = true;
}
