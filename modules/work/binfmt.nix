{
  flake.modules.nixos.work = {
    boot.binfmt.emulatedSystems = [
      "aarch64-linux"
      "armv7l-linux"
    ];
  };
}
