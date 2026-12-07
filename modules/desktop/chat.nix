{
  flake.modules.homeManager.desktop =
    { pkgs, ... }:
    {
      home.packages = with pkgs; [
        # TEMPORARY: discord 1.0.171 fails with "Cannot find module
        # 'discord_desktop_core'" (NixOS/nixpkgs#587050). Remove this override
        # once nixos-unstable includes NixOS/nixpkgs#596428.
        (discord.override {
          unwrappedDiscord = discord.unwrappedDiscord.overrideAttrs (old: {
            nativeBuildInputs = old.nativeBuildInputs ++ [ jq ];
            postInstall = (old.postInstall or "") + ''
              for app in $out/opt/*/; do
                jq --arg root "''${app}modules" '. + { disableUpdater: true, localModulesRoot: $root }' \
                  "$app/resources/build_info.json" > build_info.json
                install -m444 build_info.json "$app/resources/build_info.json"
              done
            '';
          });
        })
        caprine-bin
      ];
    };
}
