"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import todoStore from "../dataStore/page";

export default function UpdateTodoPage() {
  const router = useRouter();
  const { updateTodo } = todoStore();

  const [name, setName] = useState("");
  const [status, setStatus] = useState("");

  return (
    <div>
      <div>Update Todo</div>
      <div className="flex flex-col">
      <input
       placeholder="Todo Name"
      onChange={(event) => {
        setName(event.target.value);
          }}
        />
   <input
        placeholder="New Status"
       onChange={(event) => {
                  setStatus(event.target.value);
          }}
        />
        <button
        className="p-2 m-2 bg-blue-500 text-white"
          onClick={(event) => {
            console.log(name);
            console.log(status);
            updateTodo(name, status);
            router.push("/todos");
          }}
        >
          Update Todo
        </button>
        
      </div>
    </div>
  );
}