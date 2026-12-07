# Notes

## Learner Profile & Preferences

- **Background**: Comfortable with NixOS basics; new to flakes and the module system.
- **Goals**: Maintain & extend this repo, master dendritic Nix architecture, build/deploy a homelab, and spawn test VMs.
- **Workspace setup**: Everything lives inside `lessons/` with `lessons/.gitignore` containing only `*` so the repository root stays completely clean (zero modified or untracked files in `git status`).
- **Theme preference**: Warm charcoal dark theme in `lessons/assets/style.css` (sans-serif typography, bold cream-yellow headings, sage-green inline link pills, rose-pink accents, dark charcoal code pills; light paper styling preserved for `@media print`) plus lightweight local Nix/shell syntax highlighting via `lessons/assets/highlight.js`.
- **Session state convention**: Keep `lessons/STATE.md` up to date with repo findings, curriculum status, questions asked, and learning state so any new session can resume seamlessly.
- **Explain commands before asking the learner to run them**: break each new command into its parts (see learning record 0002).
- **Verify hands-on steps by running them first**, in the exact order the learner will, and print the real expected output in the lesson. Never commit or push.

## Curriculum Plan (ZPD Progression)

1. `0001` — Flakes & the Module System (reading `flake.nix`, `inputs`/`outputs`, pure Git-tracked evaluation, module merging).
2. `0002` — `flake-file` + `import-tree` (auto-generated `flake.nix`, `just write-flake`, `git add -N`).
3. `0003` — The Dendritic Pattern & Aspects (`flake.modules.nixos.<aspect>`, `flake.modules.homeManager.<aspect>`, `modules/default.nix`).
4. `0004` — Home Manager & Option Propagation (`modules/home/home-manager.nix`, `modules/users/options.nix`, `propagate.nix`).
5. `0005` — Host Assembly (`modules/hosts/<host>/default.nix`, `baseNameOf ./.`, Disko, secrets).
6. `0006` — Test VMs & Homelab Scaffolding (spawning a local NixOS VM from this flake, adding a homelab host).
