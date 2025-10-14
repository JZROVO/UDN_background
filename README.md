# Badges 徽章管理後台

## 🖥️環境版本

<a href="https://nodejs.org/en">
    <img src="https://img.shields.io/badge/node-20-008000">
</a>
<a href="https://nextjs.org/">
<img src="https://img.shields.io/badge/Next.JS-14.2.13-1E90FF">
</a>
<a href="https://www.typescriptlang.org/">
<img src="https://img.shields.io/badge/typescript-5.6.2-0000FF">
</a>

[//]: # '<a href="https://www.mysql.com/">'
[//]: #
[//]: # '<img src="https://img.shields.io/badge/mysql-8.0.34-0000AA">'
[//]: #
[//]: # '</a>'

## 📚簡介

- 用於管理徽章制度規則。
- 查看徽章報表

## 🪓Installation

1. Download [Docker Desktop](https://www.docker.com/products/docker-desktop/)
2. Run `sudo apt-get install docker.io`
3. Run `docker-compose up -d `

## 📝根目錄下的 env.properties 和 .env

```
該檔案請跟冠儒拿
```

- .env.local  
  參數值請至 [Firebase](https://console.firebase.google.com/u/0/project/digital-transformation-309311/settings/general/web:ZjM3N2IzMWYtNWY0NS00N2Q5LWFkZDYtODU2MmNlOTUxN2E3 'Firebase') 拿

```
NEXT_PUBLIC_apiKey
NEXT_PUBLIC_authDomain
NEXT_PUBLIC_projectId
NEXT_PUBLIC_storageBucket
NEXT_PUBLIC_messagingSenderId
NEXT_PUBLIC_appId
NEXT_PUBLIC_API_BASE_URL
NEXT_PUBLIC_EDM_API_BASE_URL
```

## 🌏啟動後

http://localhost:3000
看到GOOGLE登入畫面，表示成功啟動

## 💡環境搭建

### 本地端開發develop模式，執行

```
npm run dev
```

### 正式機，請用這個

```
docker-compose.yml
```

### 測試機機，請用這個

```
docker-compose-test.yml
```
