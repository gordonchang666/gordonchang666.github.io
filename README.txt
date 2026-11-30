《知微》文章上傳套件｜沒有翅膀，又怎樣？
2026.11.30

1. 解壓縮 ZIP。
2. 前往 https://github.com/gordonchang666/gordonchang666.github.io/upload/main
3. 將 index.html（覆蓋舊首頁）及 post-no-wings-20261130.js（新增文章）上傳至 main 分支根目錄，Commit changes。
4. GitHub Pages 部署成功後，開啟 https://gordonchang666.github.io/#read/no-wings-so-what

README.txt 與 no-wings-20261130.txt 是操作說明與全文備份，不需上傳。
保留既有 site-content.js、main.js、styles.css、舊文章 JS 及雜誌專區。
首頁以本次讀取的 GitHub main 分支 index.html 為基礎（原始 blob SHA: 0e1b4e4b7b62ee254cc6aa8fa8a455142cb5ff8d），只新增一行 script。
若下載後首頁又有新修改，請勿覆蓋新版首頁，而是在 site-content.js 及既有文章 JS 之後、security-guard.js 之前加入下列一行：
<script src="post-no-wings-20261130.js" defer></script>

全文採 UTF-8，保留使用者提供的標題、日期、作者與五段原文。
文章摘要摘自末段；網址 slug 為 no-wings-so-what。
