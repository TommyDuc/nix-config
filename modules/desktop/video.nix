{
  flake.modules.homeManager.desktop =
    {
      config,
      lib,
      pkgs,
      ...
    }:
    {
      options.desktop.haruna.enable = lib.mkEnableOption "Haruna video player";

      config = lib.mkIf config.desktop.haruna.enable {
        home.packages = [ pkgs.haruna ];
      };
    };
}
