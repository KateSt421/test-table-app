export const INITIAL_DATA = [
  {
    id: "1",
    name: "Иван Иванов",
    date: "2024-01-15",
    value: 42,
  },
  {
    id: "2",
    name: "Петр Петров",
    date: "2024-02-20",
    value: 73,
  },
  {
    id: "3",
    name: "София Сидорова",
    date: "2024-03-10",
    value: 15,
  },
];

export const TABLE_MESSAGES = {
  ADD_SUCCESS: "Запись успешно добавлена",
  EDIT_SUCCESS: "Запись успешно обновлена",
  DELETE_SUCCESS: "Запись успешно удалена",
  CONFIRM_DELETE: "Вы уверены, что хотите удалить эту запись?",
};

export const VALIDATION_RULES = {
  NAME_MIN_LENGTH: 2,
  VALUE_MIN: 0,
  VALUE_MAX: 9999,
};

export const DATE_FORMAT = "DD.MM.YYYY";
