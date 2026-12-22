import { useEffect, useState } from "react";
import { redirectToLogin } from "../pkce";

// PKCE ログインの開始と、SaaSus 側からの再開要求を受け付ける。
// code_verifier の生成・保存とログイン画面への遷移は redirectToLogin で行う。
const Login = () => {
  const [error, setError] = useState(false);
  useEffect(() => {
    void redirectToLogin().catch(() => setError(true));
  }, []);

  return error ? <p role="alert">ログインを開始できませんでした。</p> : null;
};

export default Login;
