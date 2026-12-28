const loginForm = document.getElementById('loginForm') as HTMLFormElement;
const accountInput = document.getElementById('account') as HTMLInputElement;
const passwordInput = document.getElementById('password') as HTMLInputElement;
const errorText = document.getElementById('errorText') as HTMLParagraphElement;
const togglePwdBtn = document.getElementById('togglePwdBtn') as HTMLButtonElement;
const loginBtn = document.getElementById('loginBtn') as HTMLButtonElement;

function showMessage(text: string, isSuccess = false) {
  errorText.textContent = text;
  errorText.classList.toggle('success', isSuccess);
}

togglePwdBtn.addEventListener('click', () => {
  if (passwordInput.type === 'password') {
    passwordInput.type = 'text';
    togglePwdBtn.textContent = '🙈';
  } else {
    passwordInput.type = 'password';
    togglePwdBtn.textContent = '👁';
  }
});

loginForm.addEventListener('submit', async (e: SubmitEvent) => {
  e.preventDefault();

  const account = accountInput.value.trim();
  const password = passwordInput.value.trim();

  const errors: string[] = [];
  if (!account) errors.push('手机号或邮箱不能为空');
  if (!password) errors.push('密码不能为空');

  if (errors.length > 0) {
    showMessage(errors.join('；'));
    return;
  }
  showMessage('');

  loginBtn.disabled = true;
  try {
    const res = await fetch("http://localhost:9090/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ account, password })
    });
    const data = await res.json();
    if (res.ok) {
      console.log("登录成功", data);
      localStorage.setItem("token", data.token);
      showMessage(`登录成功，欢迎 ${account}`, true);
      // 有主页后可以在这里跳转，例如：window.location.href = '/home.html'
    } else {
      showMessage(data.message);
    }
  } catch (err) {
    console.error("网络请求失败", err);
    showMessage("网络异常，请稍后重试");
  } finally {
    loginBtn.disabled = false;
  }
});
