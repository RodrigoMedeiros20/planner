import type { ptBR } from './pt-BR'

export const en: typeof ptBR = {
  nav: {
    label: 'Main menu',
    home: 'Home',
    boards: 'Boards',
    settings: 'Settings',
  },
  theme: {
    light: 'Light mode',
    dark: 'Dark mode',
  },
  home: {
    title: 'Home',
    description: 'Your tasks for today will show up here.',
  },
  boards: {
    title: 'Boards',
    description: 'Your boards will show up here.',
  },
  settings: {
    title: 'Settings',
    description: 'Make Planner work your way.',
    language: 'Language',
  },
  common: {
    loading: 'Loading...',
    showPassword: 'Show password',
  },
  auth: {
    name: 'Name',
    email: 'Email',
    password: 'Password',
    signOut: 'Sign out',
    signIn: {
      title: 'Sign in',
      description: 'Access your account to see your tasks.',
      submit: 'Sign in',
      noAccount: "Don't have an account?",
      goToSignUp: 'Create account',
    },
    signUp: {
      title: 'Create account',
      description: 'Organize your tasks in boards.',
      submit: 'Create account',
      passwordHint: 'At least 6 characters.',
      hasAccount: 'Already have an account?',
      goToSignIn: 'Sign in',
      checkEmailTitle: 'Confirm your email',
      checkEmail:
        'We sent a confirmation link to {{email}}. Open the email to activate your account.',
    },
    errors: {
      invalidCredentials: 'Wrong email or password.',
      emailNotConfirmed: 'Confirm your email before signing in.',
      userAlreadyExists: 'An account with this email already exists.',
      weakPassword: 'Choose a stronger password.',
      tooManyRequests: 'Too many attempts. Wait a few minutes and try again.',
      generic: 'Something went wrong. Try again.',
    },
  },
}
