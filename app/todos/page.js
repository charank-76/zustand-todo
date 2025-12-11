"use client";
import React from "react";
import {useRouter} from "next/navigation";
import todoStore from "../dataStore/page";
export default function Todos() {
    const router = useRouter()
  const { todos } = todoStore();
  return (
    <div className="flex flex-col">
      {todos.length == 0 ? (
        <div className="m-4 p-2">No todos yet. Create one first!</div>
      ) : (
        todos.map((todo, index) => {
          return (
            <div key={index} className="border-2 border-yellow-500 text-white m-4 p-2">
              <div>{todo.name}</div>
              <div>{todo.status}</div>
            </div>
          );
        })
      )}
      <button
      className="p-2 m-2 bg-blue-500 text-white"
      onClick={(e)=>{
        router.push('/createTodo')
      }}>
        Create New Todo
      </button>
       <button
      className="p-2 m-2 bg-blue-500 text-white"
      onClick={(e)=>{
        router.push('/updateTodo')
      }}>
       Update Todo
      </button>
    </div>
  );
}