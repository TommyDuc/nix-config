---
name: update-nvim-plugins
description: >
  Update the Neovim plugins declared in `modules/terminal/editors.nix` of the
  nix-config repository. Bumps the `rev`, `hash` and `version` of the plugins
  pinned by hand with `fetchFromGitHub`, optionally bumps the `nixpkgs` flake
  input for the plugins taken from `pkgs.vimPlugins`, shows a table for
  approval, then verifies the build. Use when the user asks to update, upgrade
  or bump their nvim/Neovim plugins, or asks whether a plugin has a newer
  version.
---

# Update Neovim Plugins

Plugins in `modules/terminal/editors.nix` come from two sources, updated
differently:

| Source                                                | Where                              | Updated by                        |
| ----------------------------------------------------- | ---------------------------------- | --------------------------------- |
| Pinned by hand (`buildVimPlugin` + `fetchFromGitHub`) | the `let` block                    | editing `rev`, `hash`, `version`  |
| `pkgs.vimPlugins`                                     | the `programs.neovim.plugins` list | bumping the `nixpkgs` flake input |

## Hard rules

- Never edit `flake.nix`; it is generated.
- Never guess a `hash`. Always compute it with the command in step 2.
- Do not bump the `nixpkgs` input without asking: it updates every package on
  the system, not only the plugins.
- Do not activate the configuration (`just test`, `just switch`); only build.

## 1. List the pinned plugins

Read `modules/terminal/editors.nix` and collect, for every
`pkgs.vimUtils.buildVimPlugin` in the `let` block: `owner`, `repo`, `rev`,
`version`. Do not rely on a fixed list of plugins; the file is the source of
truth.

## 2. Find the newest revision of each

The `version` attribute tells which ref to track:

- Looks like a release (`4.1.0`): track the newest release tag.
- Looks like a date (`2026-01-01`): track the tip of the default branch.

Newest release tag (the list is sorted, newest first; ignore the `^{}` lines):

```bash
git ls-remote --tags --sort=-v:refname https://github.com/<owner>/<repo> | head
```

Resolve the ref (`HEAD` or the tag) to a commit and its date:

```bash
curl -s https://api.github.com/repos/<owner>/<repo>/commits/<ref> \
  | jq -r '.sha, .commit.committer.date'
```

Skip the plugin if the commit equals the current `rev`. Otherwise compute the
hash of the new commit:

```bash
nix flake prefetch --json github:<owner>/<repo>/<sha> | jq -r .hash
```

Run these for all plugins in parallel.

## 3. Check for breaking changes

For each plugin that moves:

- Read the changes: `https://github.com/<owner>/<repo>/compare/<old>...<new>`
  and the release notes for a tag bump.
- A major version bump, or a commit mentioning a breaking change, requires
  checking the plugin's setup under `modules/terminal/nvim/lua/` (mostly
  `after/plugin/<name>.lua`) against the new API.
- Plugins pinned only as a `dependencies` entry of another plugin
  (for example `coop-nvim` for `coerce-nvim`) must satisfy what the dependant
  requires; update them together.

## 4. Present the table, then stop

Show one row per pinned plugin and wait for approval:

| Plugin | Current | New | Commits | Breaking changes / config edits needed |
| ------ | ------- | --- | ------- | -------------------------------------- |

`Current` and `New` are the `version` plus the short `rev`. Mark plugins that
are already up to date as such.

In the same message, ask whether to also bump `nixpkgs` for the plugins taken
from `pkgs.vimPlugins`, stating that it updates the whole system.

## 5. Apply

For each approved plugin, edit its block in `modules/terminal/editors.nix`:

- `rev`: the full new commit SHA.
- `hash`: the value from step 2.
- `version`: the tag without its `v` prefix, or the commit date as
  `YYYY-MM-DD`.

Apply any Lua config edits identified in step 3.

If the `nixpkgs` bump was approved, run `just update nixpkgs`.

## 6. Verify

Run `just build`. A `hash mismatch` error means a wrong `hash`: replace it with
the `got:` value only after confirming the `rev` is the intended one. A failing
`nvimRequireCheck` means the plugin's module layout or dependencies changed;
fix the `dependencies` or `nvimRequireCheck` attribute rather than disabling
the check.

Report what changed, then tell the user to run `just test` and open `nvim` to
confirm the plugins load. Do not commit.
