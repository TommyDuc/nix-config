# 0001 — Baseline & Mission Established

- **Date**: 2026-12-06
- **Status**: Accepted

## Context

The learner wants to understand this dendritic NixOS + Home Manager repository (`flake-file`, `import-tree`, `flake-parts`, Home Manager, host assembly) with concrete goals of maintaining this repo, mastering the dendritic pattern, and building/deploying a homelab with test VMs.

## Current Knowledge (Baseline)

- Comfortable with basic NixOS configuration editing.
- New to Nix flakes (`inputs`, `outputs`, `flake.lock`, Git-tracking requirement) and NixOS module system mechanics (how modules merge `options` and `config`).

## Next ZPD Step

Start with **Lesson 0001: Flakes & the Module System**, grounded directly in this repository's `flake.nix` and `modules/flake/nixpkgs.nix`, before introducing `flake-file` generation and dendritic aspects in Lesson 0002.
