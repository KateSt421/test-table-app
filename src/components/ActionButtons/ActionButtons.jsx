import React from "react";
import { Space } from "antd";
import { EditButton, DeleteButton } from "../Button/Button";
import "./ActionButtons.css";

const ActionButtons = ({ record, onEdit, onDelete }) => {
  return (
    <Space size="middle" className="action-buttons">
      <EditButton onClick={() => onEdit(record)} />
      <DeleteButton
        onClick={() => onDelete(record.id)}
        record={record}
        confirmTitle="Подтверждение удаления"
        confirmMessage="Вы уверены, что хотите удалить запись?"
        showRecordInfo={true}
      />
    </Space>
  );
};

export default ActionButtons;
