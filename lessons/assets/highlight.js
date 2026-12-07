/* Lightweight zero-dependency Nix & shell syntax highlighter */
(function () {
  const SHELL_CMDS = new Set([
    "nix",
    "just",
    "git",
    "sudo",
    "nixos-rebuild",
    "nh",
    "rm",
    "grep",
    "nix-channel",
    "ls",
    "cat",
  ]);

  const NIX_KEYWORDS = new Set([
    "inherit",
    "let",
    "in",
    "with",
    "rec",
    "if",
    "then",
    "else",
    "true",
    "false",
    "null",
  ]);

  function esc(s) {
    return s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function span(cls, text) {
    return `<span class="${cls}">${esc(text)}</span>`;
  }

  function isShellLine(line) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) return false;
    const first = trimmed.split(/\s+/)[0];
    return SHELL_CMDS.has(first);
  }

  function highlightShellLine(line) {
    const parts = line.match(/(\s+|"[^"]*"|'[^']*'|\|\||&&|\||>|[^\s"'|>]+)/g);
    if (!parts) return esc(line);

    let expectCmd = true;
    let expectSub = false;
    let inComment = false;

    return parts
      .map((tok) => {
        if (inComment) return span("tok-comment", tok);
        if (/^\s+$/.test(tok)) return tok;
        if (tok.startsWith("#")) {
          inComment = true;
          return span("tok-comment", tok);
        }
        if (tok === "|" || tok === "||" || tok === "&&" || tok === ">") {
          expectCmd = tok !== ">";
          expectSub = false;
          return span("tok-punct", tok);
        }
        if (tok.startsWith('"') || tok.startsWith("'")) {
          expectCmd = false;
          expectSub = false;
          return span("tok-str", tok);
        }
        if (expectCmd) {
          expectCmd = tok === "sudo";
          expectSub = !expectCmd && SHELL_CMDS.has(tok);
          return span("tok-cmd", tok);
        }
        if (tok.startsWith("-")) {
          expectSub = false;
          return span("tok-flag", tok);
        }
        if (expectSub) {
          expectSub = false;
          return span("tok-sub", tok);
        }
        if (
          tok.includes("#") ||
          tok.startsWith("./") ||
          tok.startsWith("/") ||
          tok.includes("/")
        ) {
          return span("tok-ref", tok);
        }
        if (tok.includes(".")) {
          return span("tok-ident", tok);
        }
        return span("tok-ref", tok);
      })
      .join("");
  }

  function highlightNixLine(line) {
    const out = [];
    let i = 0;
    const n = line.length;

    while (i < n) {
      const ch = line[i];

      if (ch === "#") {
        out.push(span("tok-comment", line.slice(i)));
        break;
      }

      if (ch === '"') {
        let j = i + 1;
        while (j < n && line[j] !== '"') {
          if (line[j] === "\\") j += 1;
          j += 1;
        }
        j = Math.min(j + 1, n);
        out.push(span("tok-str", line.slice(i, j)));
        i = j;
        continue;
      }

      if (
        (ch === "." && line[i + 1] === "/") ||
        (ch === "/" && i > 0 && /\s/.test(line[i - 1]))
      ) {
        let j = i;
        while (j < n && !/[\s;}\]),]/.test(line[j])) j += 1;
        out.push(span("tok-ref", line.slice(i, j)));
        i = j;
        continue;
      }

      if (/[A-Za-z_]/.test(ch)) {
        let j = i;
        while (j < n && /[A-Za-z0-9_'-]/.test(line[j])) j += 1;
        const word = line.slice(i, j);
        if (NIX_KEYWORDS.has(word)) {
          out.push(span("tok-kw", word));
        } else {
          out.push(span("tok-ident", word));
        }
        i = j;
        continue;
      }

      if ("{}[]();=:,.".includes(ch)) {
        out.push(span("tok-punct", ch));
        i += 1;
        continue;
      }

      out.push(esc(ch));
      i += 1;
    }

    return out.join("");
  }

  function highlightLine(line, blockIsShell) {
    if (/^\+\s/.test(line)) {
      return span("tok-add", "+") + highlightNixLine(line.slice(1));
    }
    if (line.trim().startsWith("#")) {
      return span("tok-comment", line);
    }
    if (blockIsShell || isShellLine(line)) {
      return highlightShellLine(line);
    }
    return highlightNixLine(line);
  }

  function highlightPre(codeEl) {
    if (codeEl.children.length > 0) return;
    const raw = codeEl.textContent || "";
    const lines = raw.split("\n");
    const nonEmpty = lines.filter((l) => l.trim() && !l.trim().startsWith("#"));
    const blockIsShell =
      nonEmpty.length > 0 && nonEmpty.every((l) => isShellLine(l));

    codeEl.innerHTML = lines
      .map((line) => highlightLine(line, blockIsShell))
      .join("\n");
  }

  function highlightInline(codeEl) {
    if (codeEl.children.length > 0) return;
    const raw = codeEl.textContent || "";
    if (!raw.trim()) return;

    if (isShellLine(raw)) {
      codeEl.innerHTML = highlightShellLine(raw);
      return;
    }
    if (raw.includes("=") || raw.includes("{") || raw.startsWith('"')) {
      codeEl.innerHTML = highlightNixLine(raw);
      return;
    }
    if (raw.startsWith("--") || /^-[A-Za-z]$/.test(raw)) {
      codeEl.innerHTML = span("tok-flag", raw);
      return;
    }
    if (raw.startsWith(".#") || raw.includes("#") && raw.length > 1) {
      codeEl.innerHTML = span("tok-ref", raw);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("pre code").forEach(highlightPre);
    document
      .querySelectorAll("code")
      .forEach((el) => {
        if (!el.closest("pre") && !el.closest("a")) {
          highlightInline(el);
        }
      });
  });
})();
