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
    description: 'Organize your tasks by subject.',
    loadError: 'We could not load your boards.',
    empty: {
      title: 'No boards yet',
      description: 'Create your first board to start organizing your tasks.',
    },
    create: 'New board',
    colors: {
      lilac: 'Lilac',
      sky: 'Blue',
      mint: 'Green',
    },
    form: {
      createTitle: 'New board',
      editTitle: 'Edit board',
      description: 'Give the board a name and pick a color.',
      name: 'Name',
      namePlaceholder: 'E.g. Studies',
      color: 'Color',
      create: 'Create board',
      nameRequired: 'Give the board a name.',
      saveError: 'We could not save the board. Try again.',
    },
    actions: {
      label: 'Actions for board {{name}}',
      edit: 'Edit',
      delete: 'Delete',
    },
    delete: {
      title: 'Delete the board "{{name}}"?',
      description:
        'The tasks in this board will be deleted too. This cannot be undone.',
      confirm: 'Delete board',
      error: 'We could not delete the board. Try again.',
    },
    toast: {
      created: 'Board "{{name}}" created.',
      updated: 'Board "{{name}}" updated.',
      deleted: 'Board "{{name}}" deleted.',
    },
  },
  settings: {
    title: 'Settings',
    description: 'Make Planner work your way.',
    language: 'Language',
  },
  common: {
    loading: 'Loading...',
    showPassword: 'Show password',
    retry: 'Try again',
    cancel: 'Cancel',
    save: 'Save',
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
