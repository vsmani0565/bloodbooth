import { useState, useEffect, useMemo } from "react";
// changed to explicit imports to avoid barrel resolution issues
import DonorCard from "../../components/DonorCard";
import FilterBar from "../../components/FilterBar";
import "./index.css";

const toCSV = (rows) => {
  if (!rows || rows.length === 0) return "";
  const keys = Object.keys(rows[0]);
  const lines = [keys.join(",")].concat(rows.map(r => keys.map(k => `"${(r[k] ?? "").toString().replace(/"/g,'""')}"`).join(",")));
  return lines.join("\n");
};

const downloadCSV = (rows, filename = "donors.csv") => {
  const blob = new Blob([toCSV(rows)], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
};

const PAGE_SIZE = 8;

const Search = () => {
  const stored = JSON.parse(localStorage.getItem("donors")) || [];
  const [donors] = useState(stored);
  const [searchText, setSearchText] = useState("");
  const [group, setGroup] = useState("All");
  const [sort, setSort] = useState("name_asc");
  const [page, setPage] = useState(1);

  useEffect(() => { setPage(1); }, [searchText, group, sort]);

  const filtered = useMemo(() => {
    let list = donors.slice();
    if (searchText) {
      const q = searchText.toLowerCase();
      list = list.filter(d => (d.name || "").toLowerCase().includes(q) || (d.phone||"").includes(q));
    }
    if (group && group !== "All") list = list.filter(d => d.bloodGroup === group);
    if (sort === "name_asc") list.sort((a,b) => (a.name||"").localeCompare(b.name||""));
    if (sort === "name_desc") list.sort((a,b) => (b.name||"").localeCompare(a.name||""));
    if (sort === "newest") list.sort((a,b) => (b.createdAt || 0) - (a.createdAt || 0));
    return list;
  }, [donors, searchText, group, sort]);

  const visible = filtered.slice(0, page * PAGE_SIZE);

  return (
    <div className="search-page">
      <FilterBar
        searchText={searchText}
        onSearch={setSearchText}
        group={group}
        onGroupChange={setGroup}
        sort={sort}
        onSortChange={setSort}
        onExport={() => downloadCSV(filtered)}
      />
      <div className="donor-list">
        {visible.map((d, i) => <DonorCard key={i} donor={d} />)}
      </div>
      {visible.length < filtered.length && (
        <div style={{textAlign:"center", margin:12}}>
          <button onClick={() => setPage(p => p + 1)}>Load more</button>
        </div>
      )}
      {filtered.length === 0 && <p>No donors found.</p>}
    </div>
  );
};

export default Search;