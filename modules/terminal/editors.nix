{
  flake.modules.nixos.terminal.programs.neovim = {
    enable = true;
    defaultEditor = true;
  };

  flake.modules.homeManager.terminal =
    { pkgs, ... }:
    let
      # Plugins pinned by hand because nixpkgs does not package them. The
      # exception is gitlinker.nvim: `vimPlugins.gitlinker-nvim` is the
      # unmaintained ruifm original, while the config uses the linrongbin16 fork.
      #
      # `nix flake update` never moves these. To update one, replace its `rev`,
      # `hash` and `version` (or run the `update-nvim-plugins` OpenCode skill):
      #
      #   curl -s https://api.github.com/repos/<owner>/<repo>/commits/HEAD | jq -r '.sha, .commit.committer.date'
      #   nix flake prefetch --json github:<owner>/<repo>/<sha> | jq -r .hash
      coop-nvim = pkgs.vimUtils.buildVimPlugin {
        pname = "coop.nvim";
        version = "2026-11-11";
        src = pkgs.fetchFromGitHub {
          owner = "gregorias";
          repo = "coop.nvim";
          rev = "ce1b286857412dc15cdac8e7e1637375fd5adddd";
          hash = "sha256-BifuLUAkDjZOkJag/fqNQMqs+zKaLfVkqudqK6vOjMs=";
        };
      };

      coerce-nvim = pkgs.vimUtils.buildVimPlugin {
        pname = "coerce.nvim";
        version = "5.1.1";
        src = pkgs.fetchFromGitHub {
          owner = "gregorias";
          repo = "coerce.nvim";
          rev = "1d0b987b02280ec03dc82f7a94acad4361eb8163";
          hash = "sha256-FcLTf48sk6i1dZjS6kRsUXM8oP43Y1Ch8L83BqYERxE=";
        };
        dependencies = [ coop-nvim ];
      };

      linrongbin-gitlinker-nvim = pkgs.vimUtils.buildVimPlugin {
        pname = "gitlinker.nvim";
        version = "2026-11-17";
        src = pkgs.fetchFromGitHub {
          owner = "linrongbin16";
          repo = "gitlinker.nvim";
          rev = "e035542b103876f7ecafaf5c7f1ff4764ca6ff55";
          hash = "sha256-Eo9tkrN5bZY1vY9bJHO2N9RbrsspSFWFqlbMfeKXdDk=";
        };
        nvimRequireCheck = "gitlinker";
      };
    in
    {
      programs.neovim = {
        enable = true;
        defaultEditor = true;
        viAlias = true;
        vimAlias = true;
        extraPackages = with pkgs; [
          fd
          ripgrep
          wl-clipboard
        ];
        plugins = with pkgs.vimPlugins; [
          SchemaStore-nvim
          blink-cmp
          catppuccin-nvim
          coerce-nvim
          conform-nvim
          fff-nvim
          hop-nvim
          linrongbin-gitlinker-nvim
          marks-nvim
          mini-nvim
          nvim-lint
          nvim-lspconfig
          nvim-treesitter.withAllGrammars
          nvim-treesitter-textobjects
          plenary-nvim
          telescope-nvim
          vim-protobuf
        ];
        initLua = ''
          vim.g.mapleader = " "
          vim.g.maplocalleader = "\\"

          require("tommy")
          require("after")
        '';
      };

      xdg.configFile = {
        "nvim/lua".source = ./nvim/lua;
        "nvim/cspell.json".source = ./nvim/cspell.json;
        "nvim/markdownlint.jsonc".source = ./nvim/markdownlint.jsonc;
      };

      home.sessionVariables.VISUAL = "nvim";

      home.shellAliases = {
        gnvim = "alacritty -e nvim";
        o = "nvim .";
      };
    };
}
