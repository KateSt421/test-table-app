import React, { useState } from "react";
import { Button as AntButton, Modal } from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  ExclamationCircleOutlined,
  SaveOutlined,
  CloseOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import "./Button.css";

const BUTTON_TYPES = {
  ADD: {
    icon: PlusOutlined,
    text: "Добавить",
    className: "button-add",
    type: "primary",
    danger: false,
    title: "Добавить запись",
  },
  EDIT: {
    icon: EditOutlined,
    className: "button-edit",
    type: "text",
    danger: false,
    title: "Редактировать",
  },
  DELETE: {
    icon: DeleteOutlined,
    className: "button-delete",
    type: "text",
    danger: true,
    title: "Удалить",
    needConfirm: true,
  },
  SAVE: {
    icon: SaveOutlined,
    text: "Сохранить",
    className: "button-save",
    type: "primary",
    danger: false,
  },
  CANCEL: {
    icon: CloseOutlined,
    text: "Отмена",
    className: "button-cancel",
    type: "default",
    danger: false,
  },
  SEARCH: {
    icon: SearchOutlined,
    className: "button-search",
    type: "text",
    danger: false,
  },
};

const Button = ({
  type = "ADD",
  onClick,
  record = null,
  confirmTitle = "Подтверждение действия",
  confirmMessage = "Вы уверены?",
  showRecordInfo = true,
  size = "middle",
  className = "",
  disabled = false,
  loading = false,
  ...props
}) => {
  const [confirmVisible, setConfirmVisible] = useState(false);
  const config = BUTTON_TYPES[type] || BUTTON_TYPES.ADD;

  const handleClick = () => {
    if (config.needConfirm) {
      setConfirmVisible(true);
    } else {
      onClick?.();
    }
  };

  const handleConfirm = () => {
    onClick?.(record);
    setConfirmVisible(false);
  };

  const handleCancel = () => {
    setConfirmVisible(false);
  };

  const renderConfirmModal = () => {
    if (!config.needConfirm) return null;

    return (
      <Modal
        title={
          <div className="confirm-modal-title">
            <ExclamationCircleOutlined className="confirm-modal-icon" />
            <span>{confirmTitle}</span>
          </div>
        }
        open={confirmVisible}
        onOk={handleConfirm}
        onCancel={handleCancel}
        okText="Подтвердить"
        cancelText="Отмена"
        okButtonProps={{
          danger: true,
          className: "confirm-modal-ok-button",
        }}
        cancelButtonProps={{
          className: "confirm-modal-cancel-button",
        }}
        className="confirm-modal"
        width={440}
        centered
        maskClosable={true}
        closable={true}
        closeIcon={<span className="confirm-modal-close">×</span>}
      >
        <div className="confirm-modal-content">
          <p className="confirm-modal-question">{confirmMessage}</p>

          {showRecordInfo && record && (
            <div className="confirm-modal-record-info">
              {record.name && (
                <div className="confirm-modal-record-item">
                  <span className="confirm-modal-record-label">Имя:</span>
                  <span className="confirm-modal-record-value">
                    {record.name}
                  </span>
                </div>
              )}
              {record.date && (
                <div className="confirm-modal-record-item">
                  <span className="confirm-modal-record-label">Дата:</span>
                  <span className="confirm-modal-record-value">
                    {record.date.format("DD.MM.YYYY")}
                  </span>
                </div>
              )}
              {record.value !== undefined && (
                <div className="confirm-modal-record-item">
                  <span className="confirm-modal-record-label">Значение:</span>
                  <span className="confirm-modal-record-value">
                    {record.value}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </Modal>
    );
  };

  return (
    <>
      <AntButton
        icon={config.icon && <config.icon />}
        onClick={handleClick}
        type={config.type}
        danger={config.danger}
        size={size}
        className={`universal-button ${config.className} ${className}`}
        title={config.title}
        disabled={disabled}
        loading={loading}
        {...props}
      >
        {config.text}
      </AntButton>

      {renderConfirmModal()}
    </>
  );
};

export const AddButton = (props) => <Button type="ADD" {...props} />;
export const EditButton = (props) => <Button type="EDIT" {...props} />;
export const DeleteButton = (props) => <Button type="DELETE" {...props} />;
export const SaveButton = (props) => <Button type="SAVE" {...props} />;
export const CancelButton = (props) => <Button type="CANCEL" {...props} />;
export const SearchButton = (props) => <Button type="SEARCH" {...props} />;

export default Button;
