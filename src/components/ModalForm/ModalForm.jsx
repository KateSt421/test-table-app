import React, { useEffect } from "react";
import { Modal, Form, Input, DatePicker, InputNumber } from "antd";
import { SaveButton, CancelButton } from "../Button/Button";
import { DATE_FORMAT } from "../../utils/constants";
import "./ModalForm.css";

const ModalForm = ({ visible, editingRecord, onSave, onCancel }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (visible) {
      if (editingRecord) {
        form.setFieldsValue({
          name: editingRecord.name,
          date: editingRecord.date,
          value: editingRecord.value,
        });
      } else {
        form.resetFields();
      }
    }
  }, [visible, editingRecord, form]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      onSave(values);
      form.resetFields();
    } catch (error) {
      console.error("Validation failed:", error);
    }
  };

  return (
    <Modal
      title={editingRecord ? "Редактировать запись" : "Добавить запись"}
      open={visible}
      onOk={handleOk}
      onCancel={onCancel}
      footer={[
        <CancelButton key="cancel" onClick={onCancel} />,
        <SaveButton key="save" onClick={handleOk} />,
      ]}
      destroyOnClose
      maskClosable={false}
      keyboard={true}
      className="custom-modal"
      transitionName=""
      maskTransitionName=""
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="name"
          label="Имя"
          rules={[
            { required: true, message: "Пожалуйста, введите имя" },
            { min: 2, message: "Имя должно содержать минимум 2 символа" },
          ]}
        >
          <Input placeholder="Введите имя" />
        </Form.Item>

        <Form.Item
          name="date"
          label="Дата"
          rules={[{ required: true, message: "Пожалуйста, выберите дату" }]}
        >
          <DatePicker
            format={DATE_FORMAT}
            style={{ width: "100%" }}
            placeholder="Выберите дату"
          />
        </Form.Item>

        <Form.Item
          name="value"
          label="Числовое значение"
          rules={[
            {
              required: true,
              message: "Пожалуйста, введите числовое значение",
            },
            {
              type: "number",
              min: 0,
              max: 9999,
              message: "Значение должно быть от 0 до 9999",
            },
          ]}
        >
          <InputNumber
            style={{ width: "100%" }}
            placeholder="Введите число"
            min={0}
            max={9999}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ModalForm;