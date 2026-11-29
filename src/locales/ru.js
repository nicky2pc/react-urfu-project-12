const ru = {
  translation: {
    header: {
      brand: "Hexlet Chat",
      logOut: "Выйти",
    },
    login: {
      title: "Войти",
      username: "Ваш ник",
      password: "Пароль",
      submit: "Войти",
      noAccount: "Нет аккаунта?",
      signupLink: "Регистрация",
      invalidCredentials: "Неверные имя пользователя или пароль",
    },
    signup: {
      title: "Регистрация",
      username: "Имя пользователя",
      password: "Пароль",
      confirmPassword: "Подтвердите пароль",
      submit: "Зарегистрироваться",
      userExists: "Такой пользователь уже существует",
    },
    notFound: {
      title: "Страница не найдена",
      text: "Но вы можете перейти",
      link: "на главную страницу",
    },
    chat: {
      channels: "Каналы",
      addChannel: "+",
      channelName: "# {{name}}",
      manageChannel: "Управление каналом",
      removeChannel: "Удалить",
      renameChannel: "Переименовать",
      messagesCount_one: "{{count}} сообщение",
      messagesCount_few: "{{count}} сообщения",
      messagesCount_many: "{{count}} сообщений",
      newMessage: "Новое сообщение",
      messagePlaceholder: "Введите сообщение...",
      send: "Отправить",
    },
    modals: {
      adding: "Добавить канал",
      renaming: "Переименовать канал",
      removing: "Удалить канал",
      channelName: "Имя канала",
      confirmRemove: "Уверены?",
      cancel: "Отменить",
      submit: "Отправить",
      remove: "Удалить",
    },
    validation: {
      required: "Обязательное поле",
      length: "От 3 до 20 символов",
      passwordLength: "Не менее 6 символов",
      passwordsMatch: "Пароли должны совпадать",
      unique: "Должно быть уникальным",
    },
    notifications: {
      channelCreated: "Канал создан",
      channelRenamed: "Канал переименован",
      channelRemoved: "Канал удалён",
    },
    errors: {
      network: "Ошибка соединения",
    },
  },
};

export default ru;
