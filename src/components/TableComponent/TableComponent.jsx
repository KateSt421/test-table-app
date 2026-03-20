import React, { useState, useEffect } from "react";
import { Table } from "antd";
import ActionButtons from "../ActionButtons/ActionButtons";
import { DATE_FORMAT } from "../../utils/constants";
import "./TableComponent.css";

const TableComponent = ({ data, onEdit, onDelete }) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 670);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 670);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (isMobile) {
    return (
      <div className="mobile-table-cards">
        {data.map((record) => (
          <div key={record.id} className="mobile-card">
            <div className="mobile-card-header">
              <span className="mobile-card-title">{record.name}</span>
              <ActionButtons
                record={record}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            </div>

            <div className="mobile-card-content">
              <div className="mobile-card-row">
                <span className="mobile-card-label">Дата:</span>
                <span className="mobile-card-value">
                  {record.date.format(DATE_FORMAT)}
                </span>
              </div>

              <div className="mobile-card-row">
                <span className="mobile-card-label">Значение:</span>
                <span className="mobile-card-value mobile-value-badge">
                  {record.value}
                </span>
              </div>
            </div>
          </div>
        ))}

        {data.length === 0 && (
          <div className="mobile-table-empty">
            <p>Нет данных для отображения</p>
          </div>
        )}
      </div>
    );
  }

  const columns = [
    {
      title: "Имя",
      dataIndex: "name",
      key: "name",
      sorter: (a, b) => a.name.localeCompare(b.name),
      sortDirections: ["ascend", "descend"],
    },
    {
      title: "Дата",
      dataIndex: "date",
      key: "date",
      render: (date) => (date ? date.format(DATE_FORMAT) : ""),
      sorter: (a, b) => a.date - b.date,
      sortDirections: ["ascend", "descend"],
    },
    {
      title: "Значение",
      dataIndex: "value",
      key: "value",
      sorter: (a, b) => a.value - b.value,
      sortDirections: ["ascend", "descend"],
    },
    {
      title: "Действия",
      key: "actions",
      render: (_, record) => (
        <ActionButtons record={record} onEdit={onEdit} onDelete={onDelete} />
      ),
    },
  ];

  return (
    <Table
      dataSource={data}
      columns={columns}
      rowKey="id"
      pagination={{ pageSize: 5 }}
      className="data-table"
      loading={false}
    />
  );
};

export default TableComponent;
