import React from "react";
import "./index.css";

const BLOOD_GROUPS = ["All","A+","A-","B+","B-","AB+","AB-","O+","O-"];

export default function FilterBar({ searchText, onSearch, group, onGroupChange, sort, onSortChange, onExport }) {
  return (
    <div className="filterbar">
      <input
        className="filter-search"
        placeholder="Search name or phone..."
        value={searchText}
        onChange={(e) => onSearch(e.target.value)}
      />
      <select value={group} onChange={(e) => onGroupChange(e.target.value)}>
        {BLOOD_GROUPS.map(g => <option key={g} value={g}>{g}</option>)}
      </select>
      <select value={sort} onChange={(e) => onSortChange(e.target.value)}>
        <option value="name_asc">Name ↑</option>
        <option value="name_desc">Name ↓</option>
        <option value="newest">Newest</option>
      </select>
      <button onClick={onExport}>Export CSV</button>
    </div>
  );
}