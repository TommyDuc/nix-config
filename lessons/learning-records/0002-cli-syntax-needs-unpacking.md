# Concepts landed in Lesson 0001, but unexplained CLI syntax did not

After Lesson 0001 the learner reported the flake and module-merging material as "all good", but did not understand `nix eval .#nixosConfigurations --apply builtins.attrNames`, which the lesson asked them to run without explaining. The gap was the command's syntax (installable path after `.#`, and `--apply`), not the idea behind it.

## Evidence

- Self-report only: "all good but I didn't really understand" the `nix eval` step. No quiz score was given, so the "all good" part is unverified.
- The command itself works on this repo and returns `[ "tommy-thinkpad" ]` (run by the agent on 2026-12-06).

## Implications

- Never ask the learner to run a command whose parts have not been explained. Break each new command into its pieces first.
- `nix eval` was re-taught in Lesson 0002 and brought back as a quiz question. Check retention again in Lesson 0003, where `nix eval` is the natural tool for inspecting `flake.modules`.
- Ask for the actual quiz score next time, so understanding is recorded from evidence and not from a general impression.
