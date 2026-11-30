export const ptBR = {
  nav: {
    label: 'Menu principal',
    home: 'Início',
    boards: 'Quadros',
    settings: 'Configurações',
  },
  theme: {
    light: 'Modo claro',
    dark: 'Modo escuro',
  },
  home: {
    title: 'Início',
    description: 'Suas tarefas do dia vão aparecer aqui.',
  },
  boards: {
    title: 'Quadros',
    description: 'Organize suas tarefas por assunto.',
    loadError: 'Não foi possível carregar seus quadros.',
    empty: {
      title: 'Nenhum quadro ainda',
      description:
        'Crie seu primeiro quadro para começar a organizar suas tarefas.',
    },
    create: 'Novo quadro',
    colors: {
      lilac: 'Lilás',
      sky: 'Azul',
      mint: 'Verde',
    },
    form: {
      createTitle: 'Novo quadro',
      editTitle: 'Editar quadro',
      description: 'Dê um nome e escolha uma cor para o quadro.',
      name: 'Nome',
      namePlaceholder: 'Ex.: Estudos',
      color: 'Cor',
      create: 'Criar quadro',
      nameRequired: 'Dê um nome ao quadro.',
      saveError: 'Não foi possível salvar o quadro. Tente de novo.',
    },
    actions: {
      label: 'Ações do quadro {{name}}',
      edit: 'Editar',
      delete: 'Excluir',
    },
    delete: {
      title: 'Excluir o quadro "{{name}}"?',
      description:
        'As tarefas deste quadro também serão excluídas. Esta ação não pode ser desfeita.',
      confirm: 'Excluir quadro',
      error: 'Não foi possível excluir o quadro. Tente de novo.',
    },
    toast: {
      created: 'Quadro "{{name}}" criado.',
      updated: 'Quadro "{{name}}" atualizado.',
      deleted: 'Quadro "{{name}}" excluído.',
    },
  },
  settings: {
    title: 'Configurações',
    description: 'Ajuste o Planner do seu jeito.',
    language: 'Idioma',
  },
  common: {
    loading: 'Carregando...',
    showPassword: 'Mostrar senha',
    retry: 'Tentar de novo',
    cancel: 'Cancelar',
    save: 'Salvar',
  },
  auth: {
    name: 'Nome',
    email: 'E-mail',
    password: 'Senha',
    signOut: 'Sair',
    signIn: {
      title: 'Entrar',
      description: 'Acesse sua conta para ver suas tarefas.',
      submit: 'Entrar',
      noAccount: 'Ainda não tem conta?',
      goToSignUp: 'Criar conta',
    },
    signUp: {
      title: 'Criar conta',
      description: 'Organize suas tarefas em quadros.',
      submit: 'Criar conta',
      passwordHint: 'Mínimo de 6 caracteres.',
      hasAccount: 'Já tem conta?',
      goToSignIn: 'Entrar',
      checkEmailTitle: 'Confirme seu e-mail',
      checkEmail:
        'Enviamos um link de confirmação para {{email}}. Abra o e-mail para ativar sua conta.',
    },
    errors: {
      invalidCredentials: 'E-mail ou senha incorretos.',
      emailNotConfirmed: 'Confirme seu e-mail antes de entrar.',
      userAlreadyExists: 'Já existe uma conta com este e-mail.',
      weakPassword: 'Escolha uma senha mais forte.',
      tooManyRequests:
        'Muitas tentativas. Aguarde alguns minutos e tente de novo.',
      generic: 'Algo deu errado. Tente de novo.',
    },
  },
}
