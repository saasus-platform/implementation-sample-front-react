# implementation-sample-front-react

This is a SaaS implementation sample using the SaaSus SDK

## Run React Front

```
git clone git@github.com:saasus-platform/implementation-sample-front-react.git
cd ./implementation-sample-front-react
cp ./.env.example .env
```

```
vi .env

# Set Env for Redirect Login Page
# Get it in the SaaSus Admin Console
REACT_APP_LOGIN_URL=https://auth.xxxxxxxxxx.com
```

```
npm install
npm start
```

## PKCE

PKCE（S256）でログインする場合は `/login` から開始します。SaaSus の管理コンソールで
PKCE を必須にする場合は、PKCE 開始 URL にこのアプリの `/login` の絶対 URL を
設定してください（例: `http://localhost:3000/login`）。SaaSus のコールバック URL は
このアプリの `/callback` に設定します。

PKCE 必須時は、SaaSus のログイン画面を直接開いた場合も開始 URL を経由して元の画面に戻ります。
そのため、`REACT_APP_LOGIN_URL` は SaaSus のログイン画面の URL に設定し、
認証開始からコールバックまで同じブラウザーのタブを使用してください。
`code_verifier` はそのタブの sessionStorage に一時保存します。
このサンプルは PKCE を使わない従来方式にも対応し、コールバック時に
`code_verifier` の有無に応じて認証情報の取得方法を切り替えます。
