# Mission

## Why I Am Learning This

I want to deeply understand how this NixOS + Home Manager repository works (`flake.nix`, `flake-parts`, `flake-file`, `import-tree`, dendritic aspects, and Home Manager integration) so that I can:

1. **Maintain and extend this repository confidently** — add new modules, packages, inputs, and host configurations without guessing or breaking evaluation.
2. **Master the dendritic Nix architecture** — understand how `flake-parts`, `flake-file`, and `import-tree` compose NixOS and Home Manager aspects cleanly.
3. **Create and deploy my own homelab and spawn test VMs** — build new host configurations from scratch, test them safely in local NixOS VMs, and deploy them to homelab machines.

## Starting Point

- Familiar with NixOS basics (editing straightforward configs).
- New to Nix flakes and the NixOS module system internals.

## Success Criteria

- Can read any file in `modules/` and trace where its inputs, NixOS config, and Home Manager config end up.
- Can add a new feature module (with a flake input) and regenerate `flake.nix` using `just write-flake`.
- Can scaffold a new homelab host under `modules/hosts/<hostname>/` and boot it locally in a NixOS test VM.
