# `flake-file` placement and `nix eval --apply` landed; two lifecycle steps need spacing

The learner understands where `flake-file.inputs` declarations live, how `lib.mkDefault` merges with plain values, how `import-tree` skips `/_` paths, and how `nix eval ... --apply builtins.attrNames` works (closing the syntax gap from LR-0002). Two edge cases in the `write-flake` lifecycle—that untracked files are silently ignored without `git add -N`, and that `flake.lock` updates on the next Nix command rather than during `write-flake`—were missed on recall and should be spaced into Lesson 0003.

## Evidence

- Lesson 0002 quiz results (pasted from quiz widget): 4 / 6 attempted and correct (Q1 `flake-file.inputs`, Q2 `nix eval --apply`, Q4 `lib.mkDefault`, Q5 `/_` skip).
- Missed Q3 (picked "warns that an untracked module was found" instead of silent no-op) and Q6 (picked "immediately" instead of "next Nix command").
- Hands-on exercise (creating `modules/scratch.nix`, observing `git add -N`, `just write-flake`, `nix flake metadata`, and cleanup): reported "went well".

## Implications

- `nix eval` with `--apply builtins.attrNames` is now usable as a tool in Lesson 0003 to inspect `.#modules.nixos` and `.#modules.homeManager` without re-teaching the flag.
- Space Q3 (silent skip on untracked files) and Q6 (`write-flake` vs `flake.lock` timing) into Lesson 0003's retrieval practice to build storage strength.
