require("coerce").setup()

vim.keymap.set("n", "<leader>cr", "<Plug>(coerce-normal)", { desc = "Coerce word" })
vim.keymap.set("n", "<leader>co", "<Plug>(coerce-normal-no-lsp)", { desc = "Coerce word (no LSP)" })
vim.keymap.set("n", "<leader>gcr", "<Plug>(coerce-motion)", { desc = "Coerce motion" })
vim.keymap.set("x", "<leader>gcr", "<Plug>(coerce-visual)", { desc = "Coerce selection" })
