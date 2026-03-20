import { useState } from "react";
import { message } from "antd";
import dayjs from "dayjs";

export const useTableData = (initialData) => {
  const [data, setData] = useState(() =>
    initialData.map((item) => ({
      ...item,
      date: dayjs(item.date),
    })),
  );

  const [editingRecord, setEditingRecord] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const handleAdd = () => {
    setEditingRecord(null);
    setModalVisible(true);
  };

  const handleEdit = (record) => {
    setEditingRecord(record);
    setModalVisible(true);
  };

  const handleSave = (values) => {
    if (editingRecord) {
      setData((prevData) =>
        prevData.map((item) =>
          item.id === editingRecord.id
            ? {
                ...item,
                ...values,
                id: item.id,
                date: dayjs(values.date),
              }
            : item,
        ),
      );
      message.success("Запись успешно обновлена");
    } else {
      const newRecord = {
        ...values,
        id: Date.now().toString(),
        date: dayjs(values.date),
      };
      setData((prevData) => [...prevData, newRecord]);
      message.success("Запись успешно добавлена");
    }
    setModalVisible(false);
  };

  const handleDelete = (id) => {
    setData((prevData) => prevData.filter((item) => item.id !== id));
    message.success("Запись успешно удалена");
  };

  const handleCancel = () => {
    setModalVisible(false);
  };

  return {
    data,
    editingRecord,
    modalVisible,
    handleAdd,
    handleEdit,
    handleSave,
    handleDelete,
    handleCancel,
  };
};
