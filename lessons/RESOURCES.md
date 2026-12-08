# Resources

High-trust primary sources grounding the lessons in this workspace.

## Core Nix, Flakes & Module System

- **[nix.dev — Flakes Concept Guide](https://nix.dev/concepts/flakes.html)** — Official Nix.dev conceptual overview of how `inputs`, `outputs`, and `flake.lock` work.
- **[Nix Reference Manual — `nix flake`](https://nixos.org/manual/nix/stable/command-ref/new-cli/nix3-flake.html)** — Authoritative specification of flake schema, pure evaluation, and Git-tracked file rules.
- **[nix.dev — NixOS Module System](https://nix.dev/tutorials/module-system/)** — Hands-on tutorial explaining `imports`, `options`, `config`, and how modules merge attribute sets.
- **[NixOS Manual — Writing NixOS Modules](https://nixos.org/manual/nixos/stable/#sec-writing-modules)** — Official reference for `mkOption`, `mkDefault`, `mkForce`, and module evaluation.

## Dendritic Architecture (`flake-parts`, `flake-file`, `import-tree`)

- **[flake.parts Documentation](https://flake.parts/)** — Official docs for `flake-parts` (`mkFlake`, `flake.modules`, and module-based flake composition). See also [`flake-parts.modules` reference](https://flake.parts/options/flake-parts-modules.html) for class checking and `flake.modules.<class>.<name>`.
- **[denful/flake-file](https://github.com/denful/flake-file)** — The exact `flake-file` library used by this repo to generate `flake.nix` from `flake-file.inputs` and `flake-file.nixConfig`. When citing its source, use the revision pinned in `flake.lock`, not `main`.
- **[flake-file documentation](https://flake-file.denful.dev)** — Author's docs site: why flake-file exists, `write-flake`, the sync check. Use for: anything about generating `flake.nix`.
- **[denful/import-tree](https://github.com/denful/import-tree)** — The directory auto-importer used by this repo's `flake.nix` (`inputs.import-tree ./modules`).
- **[import-tree documentation](https://import-tree.oeiuwq.com)** — Author's docs site: discovery rules, the `/_` skip convention, the filter API. Use for: which files get imported.
- **[Nix Reference Manual — `nix eval`](https://nixos.org/manual/nix/stable/command-ref/new-cli/nix3-eval.html)** — Reference for `nix eval` and `--apply`. Use for: inspecting flake outputs without building.
- **[mightyiam/dendritic](https://github.com/mightyiam/dendritic)** — Community documentation and rationale behind the dendritic Nix pattern (every file is a flake-parts module; features own their cross-cutting aspects).

## Home Manager & Homelab / Test VMs

- **[Home Manager Manual](https://nix-community.github.io/home-manager/)** — Official guide for running Home Manager as a NixOS module (`useGlobalPkgs`, `useUserPackages`, user options).
- **[NixOS Manual — Running NixOS in a VM (`build-vm`)](https://nixos.org/manual/nixos/stable/#sec-building-vm)** — Building and booting a NixOS configuration locally in QEMU/KVM for safe testing.

## Communities (For Acquiring Wisdom)

- **[NixOS Discourse](https://discourse.nixos.org/)** — Primary community forum for architecture discussions, debugging, and homelab patterns.
- **[NixOS Matrix (`#users:nixos.org`)](https://matrix.to/#/#users:nixos.org)** — Real-time community help channel.
