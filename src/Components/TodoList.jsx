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

 const handleCheck=(id)=>{
  const update=data.map((t)=>t.id === id?{...t, completed: !t.completed}:t)
  setData(update)
 }

 const handleDelete=(id)=>{
       const update=data.filter((t)=>t.id !== id)
       setData(update)
 }

  return (
    <div className="flex items-center flex-col gap-5">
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
      
   <div className="flex p-1 justify-around w-[400px] bg-slate-400">
        <div className="flex w-full flex-col gap-2 bg-green-200">
        {data.map((t) => (
          <div
            key={t.id}
            className="rounded-md w-full flex justify-between gap-3 px-4 bg-slate-300"
          >
            <input
              type="checkbox"
              value={input}
              onChange={()=>handleCheck(t.id)}
            />
            <span className={t.completed? "line-through text-gray-500": ""}>
              {t.value}
            </span>
            <button onClick={()=>handleDelete(t.id)}>
              <Trash className="h-5 w-5" />
            </button>
          </div>
        ))}
      </div>

      <div className="flex w-full justify-between bg-red-200">
       <div className="flex justify-center w-full">
         <button className="bg-blue-400 w-full flex underline justify-center">Checked</button>
       </div>
       <div className="flex flex-col justify-center w-full">
         <button className="flex w-full justify-center underline">Unchecked</button>
         data.map{}
       </div>
      </div>
   </div>
    </div>
  );
};

export default TodoList;
