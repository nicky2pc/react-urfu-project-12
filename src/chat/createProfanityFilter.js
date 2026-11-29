import filter from "leo-profanity";

// Словарь leo-profanity живёт в модуле библиотеки. Он выставляется явно при
// каждом запуске, поэтому результат не зависит от предыдущих запусков.
const createProfanityFilter = () => {
  filter.loadDictionary("ru");
  filter.add(filter.getDictionary("en"));
  return (text) => filter.clean(text);
};

export default createProfanityFilter;
