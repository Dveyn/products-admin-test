import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Input, Checkbox } from '../../../shared/ui'
import { authApi } from '../api/auth.api'
import { useAuthStore } from '../store/auth.store'
import { IconPerson, IconLock, IconEye, IconEyeOff, IconClear } from './icons'
import styles from './LoginForm.module.css'
import logo from '../../../assets/logo.svg'
import { clsx } from '../../../shared/utils/clsx'

interface AuthErrorResponse {
  message?: string
}

export const LoginForm: React.FC = () => {
  const navigate = useNavigate()
  const setAuth = useAuthStore((s) => s.setAuth)
  const [login, setLogin] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [loginError, setLoginError] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [apiError, setApiError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoginError('')
    setPasswordError('')
    setApiError('')

    const trimLogin = login.trim()
    const hasLogin = trimLogin.length > 0
    const hasPassword = password.length > 0

    if (!hasLogin) setLoginError('Обязательное поле')
    if (!hasPassword) setPasswordError('Обязательное поле')
    if (!hasLogin || !hasPassword) return

    try {
      const { data } = await authApi.post<{ accessToken: string }>('/auth/login', {
        username: trimLogin,
        password,
      })
      setAuth(data.accessToken, rememberMe)
      navigate('/', { replace: true })
    } catch (err: unknown) {
      const axErr = err as { response?: { data?: AuthErrorResponse; status?: number } }
      const msg = axErr.response?.data?.message ?? 'Ошибка входа'
      setApiError(msg)
    }
  }

  return (
    <div className={styles.loginFormContainer}>
      <div className={styles.formWrapper}>
        <form onSubmit={handleSubmit} className={styles.loginForm}>
          <div className={styles.logoWrapper}>
            <div className={styles.logo}>
              <img src={logo as unknown as string} alt="" className={styles.logoImage} />
            </div>
          </div>
          <div className={styles.formContent}>
            <h1 className={styles.title}>Добро пожаловать!</h1>
            <p className={styles.description}>Пожалуйста, авторизируйтесь</p>
          </div>
          <div className={styles.formInputs}>
            <Input
              label="Логин"
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              required
              className={styles.input}
              placeholder="Логин"
              type="text"
              icon={<IconPerson />}
              rightIcon={<IconClear onClick={() => setLogin('')} />}
              error={loginError}
            />
            <Input
              label="Пароль"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className={styles.input}
              placeholder="Пароль"
              type={showPassword ? 'text' : 'password'}
              icon={<IconLock />}
              rightIcon={
                <span onClick={() => setShowPassword((p) => !p)} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && setShowPassword((p) => !p)}>
                  {showPassword ? <IconEyeOff /> : <IconEye />}
                </span>
              }
              error={passwordError}
            />
            {apiError && <p className={styles.apiError}>{apiError}</p>}
            <Checkbox label="Запомнить данные" checked={rememberMe} onCheckedChange={setRememberMe} />
            <button type="submit" className={clsx(styles.submitButton)}>
              Войти
            </button>
            <div className={styles.divider}>
              <span className={styles.dividerLine} />
              <span className={styles.dividerText}>или</span>
              <span className={styles.dividerLine} />
            </div>
            <p className={styles.footerLink}>
              Нет аккаунта? <a href="#" className={styles.footerLinkCreate} onClick={(e) => e.preventDefault()}>Создать</a>
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}
