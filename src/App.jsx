import React, { useState } from "react";
import { AddButton } from "./components/Button/Button";
import TableComponent from "./components/TableComponent/TableComponent";
import ModalForm from "./components/ModalForm/ModalForm";
import SearchInput from "./components/SearchInput/SearchInput";
import { useTableData } from "./hooks/useTableData";
import { INITIAL_DATA } from "./utils/constants";
import "antd/dist/reset.css";
import "./App.css";

const App = () => {
  const {
    data,
    editingRecord,
    modalVisible,
    handleAdd,
    handleEdit,
    handleSave,
    handleDelete,
    handleCancel,
  } = useTableData(INITIAL_DATA);

  const [searchText, setSearchText] = useState("");

  const filteredData = data.filter((record) => {
    if (!searchText) return true;

    return (
      record.name.toLowerCase().includes(searchText) ||
      (record.date && record.date.format("DD.MM.YYYY").includes(searchText)) ||
      record.value.toString().includes(searchText)
    );
  });

  return (
    <div className="app">
      <div className="container">
        <h1>Управление данными</h1>

        <div className="table-controls">
          <AddButton onClick={handleAdd} />
          <SearchInput onSearch={setSearchText} />
        </div>

        <TableComponent
          data={filteredData}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        <ModalForm
          visible={modalVisible}
          editingRecord={editingRecord}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      </div>
    </div>
  );
};

export default App;
