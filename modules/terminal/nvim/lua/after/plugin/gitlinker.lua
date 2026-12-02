require("gitlinker").setup()

vim.keymap.set({ "n", "v" }, "<leader>gy", "<cmd>GitLink<cr>", { desc = "Yank git link on remote" })
vim.keymap.set({ "n", "v" }, "<leader>gY", "<cmd>GitLink!<cr>", { desc = "Open git link on remote" })
vim.keymap.set({ "n", "v" }, "<leader>gb", "<cmd>GitLink blame<cr>", { desc = "Yank git blame on remote" })
vim.keymap.set({ "n", "v" }, "<leader>gB", "<cmd>GitLink! blame<cr>", { desc = "Open git blame on remote" })
