# 秋信（letterlater）

給自己的一封秋日關係問答信箋 — 收錄每日卡片問答與秋日回音、星期三關係塔羅花瓣牌陣、沉浸情境故事與信箱紀錄。

本專案為純前端靜態 React SPA（Single Page Application），資料預設儲存於瀏覽器的 `localStorage`，無需後端伺服器即可部署上線。

- 原始儲存庫：[nina7774045-tech/letterlater](https://github.com/nina7774045-tech/letterlater)

---

## 技術棧

- **React 19** + **TypeScript 7**
- **Vite 8**（開發伺服器與打包建置）
- **Tailwind CSS v4**（`@tailwindcss/vite`）
- **GitHub Actions** + **GitHub Pages**（自動化 CI/CD 部署）

---

## 環境需求

- **Node.js**：`>= 20.19.0`（本機驗證環境為 Node `v26.15.1`、npm `11.21.3`；GitHub Actions 使用 Node `22`）
- **npm**：隨 Node.js 內建

---

## 快速開始

```bash
# 1. 安裝相依套件
npm install

# 2. 啟動開發伺服器（預設 http://localhost:3000）
npm run dev

# 3. 執行 TypeScript 型別檢查
npm run lint

# 4. 建置正式版本（輸出至 dist/）
npm run build

# 5. 本機預覽建置結果（預設 http://localhost:4173）
npm run preview
```

### 常用 npm scripts

| 指令 | 說明 |
| --- | --- |
| `npm run dev` | 啟動 Vite 開發伺服器（`--port=3000 --host=0.0.0.0`） |
| `npm run lint` | 執行 `tsc --noEmit` 進行型別檢查 |
| `npm run build` | 打包正式環境靜態檔案至 `dist/` |
| `npm run preview` | 預覽 `dist/` 建置成果（`--port=4173`） |
| `npm run clean` | 清除 `dist/` 建置輸出目錄 |

---

## 工程設定與調整紀錄

### 1. `package.json` 整理與套件安裝

檢視原始碼（`src/`）後，確認本專案並未使用模板內建的後端與 AI 相關套件，因此進行了以下最佳化：

- 更新專案基本資訊：`name` 改為 `letterlater`、`version` 設為 `1.0.0`、補上 `description` 與 `engines`（`node >= 20.19.0`）。
- 移除未使用的相依套件：`@google/genai`、`express`、`dotenv`、`lucide-react`、`@types/express`、`tsx`、`esbuild`、`autoprefixer`。
- 將建置期工具（`vite`、`@vitejs/plugin-react`、`@tailwindcss/vite`）移至 `devDependencies`，讓 `dependencies` 僅保留執行期所需的 `react` 與 `react-dom`。
- 精簡 `clean` script 為 `rm -rf dist`（移除過時的 `server.js`），新增 `preview` 連接埠設定。
- 執行 `npm install` 產生 `package-lock.json`（供 CI 使用 `npm ci` 確保版本一致）：
  - 安裝 42 個套件（共稽核 49 個套件），**0 個安全漏洞**。

### 2. Vite 靜態資源路徑修正（支援 GitHub Pages 子路徑部署）

- 將 [src/data/content.ts](src/data/content.ts) 中原本寫死的絕對路徑 `'/src/assets/images/autumn_letter_hero_1798011816162.jpg'` 改為 ES module import，讓 Vite 自動打包並加上檔案指紋（`dist/assets/autumn_letter_hero_*.jpg`），避免部署至 GitHub Pages 子路徑（`/letterlater/`）時圖片 404。
- 更新 [vite.config.ts](vite.config.ts)：
  - 改用 ESM 標準的 `fileURLToPath` 取代 CommonJS `__dirname`。
  - 設定 `base: process.env.VITE_BASE_PATH || './'`：本機與一般靜態空間預設使用相對路徑；GitHub Actions 部署時傳入 `VITE_BASE_PATH=/<repo-name>/`。
  - 移除已無必要的 `copy-unbundled-src-assets` 自訂外掛（避免重複複製 ~807 KB 的圖檔）與 `lucide-react` 預打包項目。

### 3. GitHub Actions 自動部署（GitHub Pages）

已建立工作流程檔案 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)：

- **觸發條件**：推送至 `main` 分支（`push`）或於 GitHub 介面手動觸發（`workflow_dispatch`）。
- **權限與併發控制**：最小權限（`contents: read`、`pages: write`、`id-token: write`），並設定 `concurrency` 避免重複部署衝突。
- **執行流程**：
  1. `actions/checkout@v4` 檢出程式碼。
  2. `actions/setup-node@v4` 安裝 Node.js 22 並啟用 npm 快取。
  3. `npm ci` 依 `package-lock.json` 穩定安裝相依套件。
  4. `npm run lint` 執行 TypeScript 型別檢查（未通過則中止部署）。
  5. `npm run build` 並注入 `VITE_BASE_PATH: /${{ github.event.repository.name }}/` 建置正式版。
  6. `actions/configure-pages@v5`、`actions/upload-pages-artifact@v3` 上傳 `dist/`。
  7. `actions/deploy-pages@v4` 部署至 GitHub Pages。

#### 首次啟用 GitHub Pages 步驟

1. 前往 GitHub 儲存庫的 **Settings → Pages**。
2. 在 **Build and deployment → Source** 下拉選單選擇 **GitHub Actions**。
3. 將本機變更（包含 `package.json`、`package-lock.json`、`vite.config.ts`、`src/data/content.ts`、`.github/workflows/deploy.yml`、`.gitignore`、`README.md`）推送至 `main` 分支。
4. 前往 **Actions** 頁籤確認 `Deploy to GitHub Pages` 執行成功。
5. 部署完成後，網站網址為：
   `https://nina7774045-tech.github.io/letterlater/`

> **提示**：由於此儲存庫預設仍包含 `.env.example`，若未來加入需要 API Key 的後端服務，請改用 GitHub **Settings → Secrets and variables → Actions** 管理機密，切勿將金鑰寫死在前端程式碼或 `.env` 中提交至版控。

### 4. `.gitignore` 設計

已強化 [`.gitignore`](.gitignore)，涵蓋以下類別以避免誤傳不必要或機密檔案：

- **套件依賴**：`node_modules/`、`.pnp*`、`.yarn/*`（保留 Yarn 必要設定）
- **建置與型別快取**：`dist/`、`dist-ssr/`、`build/`、`out/`、`*.tsbuildinfo`
- **測試與覆蓋率**：`coverage/`、`.nyc_output/`、`playwright-report/`、`test-results/`
- **日誌檔案**：`logs/`、`*.log`、`npm-debug.log*`、`yarn-*.log*`、`pnpm-debug.log*`
- **環境變數與隱私機密**：`.env`、`.env.*`（例外保留 `!.env.example`）、`*.pem`、`*.key`、`*.crt`、`*.p12`、`id_rsa*`、`secrets.*`、`credentials.json`、`service-account*.json`
- **快取與暫存檔**：`.cache/`、`.vite/`、`.eslintcache`、`.turbo/`、`tmp/`、`temp/`、`*.tmp`、`*.bak`、`*.swp`
- **部署工具本機狀態**：`.vercel/`、`.netlify/`、`.firebase/`、`.wrangler/`
- **作業系統與編輯器**：`.DS_Store`、`Thumbs.db`、`Desktop.ini`、`.vscode/*`（保留團隊共用設定檔）、`.idea/` 等

---

## 專案目錄結構

```text
letterlater/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Pages 自動部署工作流程
├── design/                     # 原始設計稿與參考檔案
├── src/
│   ├── assets/images/          # 圖片素材（由 Vite 打包）
│   ├── components/             # 共用 UI 元件
│   ├── data/                   # 問答題庫、塔羅牌與情境故事內容
│   ├── screens/                # 各頁面畫面元件
│   ├── utils/                  # 音效與 localStorage 工具
│   ├── App.tsx                 # 主應用程式與畫面切換邏輯
│   ├── index.css               # Tailwind v4 主題與動畫樣式
│   ├── main.tsx                # React 進入點
│   └── types.ts                # TypeScript 型別定義
├── .env.example                # 環境變數範例檔
├── .gitignore                  # Git 忽略規則
├── index.html                  # HTML 入口
├── metadata.json               # 應用中繼資訊
├── package.json                # 專案設定與 scripts
├── package-lock.json           # 相依套件版本鎖定檔
├── README.md                   # 專案說明與操作紀錄
├── tsconfig.json               # TypeScript 設定
└── vite.config.ts              # Vite 建置與開發伺服器設定
```

---

## 驗證結果

- `npm install`：通過（新增 42 個套件、0 個漏洞，已產生 `package-lock.json`）。
- `npm run lint`（`tsc --noEmit`）：通過，無型別錯誤。
- `npm run build`（預設 `./` 與 `VITE_BASE_PATH=/letterlater/` 兩種模式）：皆通過（約 `130ms` 完成建置），主圖已正確打包並引用於 `dist/assets/`。
- `npm run dev`：開發伺服器可於 `http://127.0.0.1:3000/` 正常啟動（`VITE v8.4.5 ready in 161 ms`），HTTP 回應狀態 `200 OK`。
