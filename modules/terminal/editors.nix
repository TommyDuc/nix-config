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
        version = "2026-01-01";
        src = pkgs.fetchFromGitHub {
          owner = "gregorias";
          repo = "coop.nvim";
          rev = "26df3be54846ed44b5a9d7749f7780049931b8a8";
          hash = "sha256-Kntwgxjr1skuxE7rOEeLip4OzOAs+YNx6DcPNkTMUwI=";
        };
      };

      coerce-nvim = pkgs.vimUtils.buildVimPlugin {
        pname = "coerce.nvim";
        version = "4.1.0";
        src = pkgs.fetchFromGitHub {
          owner = "gregorias";
          repo = "coerce.nvim";
          rev = "b7927c42bd7f3adaae5f5dcf86a89140d5d80430";
          hash = "sha256-Pd++sslfMn5ZYQowiCMkcyVpyHGZ/qtNlsaacbutDcY=";
        };
        dependencies = [ coop-nvim ];
      };

      linrongbin-gitlinker-nvim = pkgs.vimUtils.buildVimPlugin {
        pname = "gitlinker.nvim";
        version = "2026-01-01";
        src = pkgs.fetchFromGitHub {
          owner = "linrongbin16";
          repo = "gitlinker.nvim";
          rev = "b710fe0e0c997236104f43db49905ab67f8d1f64";
          hash = "sha256-Oh9/AIE5rskv1BgZN2mOmb9QpfX/XBiMnfDDxZBqIF8=";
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
