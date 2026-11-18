import { Trash } from "lucide-react";
import React, { useState } from "react";

const TodoList = () => {
  const [input, setInput] = useState("");
  const [data, setData] = useState([]);
 
  const handleAdd = (e) => {
    const obj = {
      id: Date.now(),
      value: input,
      completed: false,
    };

    setData((prev) => [...prev, obj]);
    setInput("");
  };

  const isChecked = (id) => {
    const update = data.map((item) =>
      item.id === id ? { ...item, completed: !item.completed } : item,
    );

    setData(update);
  };

  const handleDelete = (id) => {
  const update = data.filter((item) => item.id !== id);
  setData(update);
};
  return (
    <div>
      <div className="flex items-center gap-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="rounded-full bg-slate-200 px-4 py-2"
          type="text"
          placeholder="type here..."
        />
        <button
          onClick={handleAdd}
          className="rounded-full bg-slate-200 px-4 py-2"
        >
          Add
        </button>
      </div>
      <div className="flex flex-col gap-2 mt-4">
        {data.map((t) => (
          <div
            key={t.id}
            className="rounded-md w-full flex justify-between gap-3 px-4 bg-slate-300"
          >
            <input
              checked={t.completed}
              onChange={() => isChecked(t.id)}
              type="checkbox"
              className="bg-red-400"
            />
            <span className={t.completed ? "line-through text-gray-500" : ""}>
              {t.value}
            </span>
            <button onClick={() => handleDelete(t.id)}>
              <Trash className="h-5 w-5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodoList;
