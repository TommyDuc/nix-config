let
  host = baseNameOf ./.;
in
{
  flake.modules.homeManager.${host}.programs.opencode.settings.mcp.servers.atlassian.disabled = false;
}
