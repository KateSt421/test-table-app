import React from "react";
import { Input } from "antd";
import { SearchButton } from "../Button/Button";
import "./SearchInput.css";

const SearchInput = ({ onSearch, placeholder = "Поиск по всем полям..." }) => {
  const handleSearch = (e) => {
    onSearch(e.target.value.toLowerCase());
  };

  return (
    <div className="search-wrapper">
      <Input
        placeholder={placeholder}
        onChange={handleSearch}
        allowClear
        className="search-input"
        prefix={<SearchButton />}
      />
    </div>
  );
};

export default SearchInput;
