## 0.3.2 ( 2025-10-14 )

### ci

- 修正 CI/CD 錯誤

### chore

- 設定 EDM 報表 API 路徑

## 0.3.1 ( 2025-10-08 )

### feat

- 新增 EDM A ~ H 的對應中文
- 新增 Not found 頁面
- 新增資料及登出功能至 Sidebar 上
- 移除 AppBreadcrumb 主要分類上的連結
- 移除在 Breadcrumb 登出功能
- 儲存使用者資料至 localStorage
- 移除不必要的 Metadata 資訊

### fix

- 修正登出未正確清除 cookie

### style

- 新增 Mobile 側邊欄，pad 以上隱藏

### refactor

- 移除 report 不必要的頁面檔案

### chore

- 修改 meta description 及新增 og 圖片

## 0.3.0 ( 2025-08-29 )

### feat

- 新增 EDM 頁面及功能，A-H 檔案下載
- 新增 EDM 路由

### chore

- 新增 MUI 可用 CSS Variable

## 0.2.9 ( 2025-06-13 )

### feat

- 新增指定使用者徽章查詢
- 新增徽章獲得查詢功能
- 新增時間選取功能
- 新增徽章選擇功能
- 新增取得狀態功能

### chore

- 更新 Next 版本
- 新增 MUI Date 套件
- 新增 React-window 套件
- 新增 Dayjs 套件

## 0.2.8 ( 2024-11-21 )

### refactor

- 重構 Dialog Hook 更改為 Toggle Hook

### style

- 新增 SidebarList 元件
- 新增徽章獲得列表頁面
- 新增用戶行為分析頁面
- 調整新增徽章頁面、路由
- Table Head 改 Map 渲染
- Category Dialog 切版

## 0.2.7 ( 2024-11-07 )

### feat

- 新增 Dialog Hook

### style

- 新增徽章類別頁面
- 新增卡片共用元件
- 修正輸入框圓角

## 0.2.6 ( 2024-11-04 )

### style

- 調整新增、編輯徽章的圖片上傳樣式
- 調整 SideBar 展開邏輯

### refactor

- 修正變數命名錯誤 userSingIn > userSignIn

### docs

- 調整 login 檔案命名
- 調整 firebase.ts 檔案資料夾位置
- 補充 README 文件說明

## 0.2.5 ( 2024-11-01 )

### feat

- 將 LocalStorage 改寫 Cookie
- 新增 Middleware 檢查 Cookie

### chore

- 新增 jwt-decode 套件
- 新增 lint-staged 套件
- 調整 pre-commit 檢查

## 0.2.4 ( 2024-10-29 )

### feat

- 新增用戶 Google SignIn
- 新增用戶 Google SignOut

### chore

- 新增 Firebase 套件

## 0.2.3 ( 2024-10-25 )

### style

- 新增用戶管理頁面
- 新增用戶資訊頁面、Dialog
- 調整 SideBar 顯示
- 調整 TableActionsButton 樣式

## 0.2.2 ( 2024-10-15 )

### style

- 新增 LF 的程式碼風格
- 刪除未使用的import

## 0.2.1 ( 2024-10-15 )

### fix

- 修正commit未執行husky

## 0.2.0 ( 2024-10-15 )

### feat

- 新增後台Sidebar
- 新增新增徽章頁面
- 新增編輯徽章頁面部分內容
- 新增登入頁面
- 新增徽章管理、用戶管理、通知提醒、報表分析路由
- 新增 MUI theme 的 breakpoints 位置

### fix

- 修正 Next Font 文字設定位置

## 0.1.0 ( 2024-09-30 )

### chore

- 環境創建(next、TypeScript)
- 套件安裝(Mui、Sass)
- 程式碼風格(ESLint、Prettier)
- 使用 Mui CSS reset
- 使用 Next Font
