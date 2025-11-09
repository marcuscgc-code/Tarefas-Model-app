import { useState } from "react";
import Input from "./Input";
function AddTask({ onAddTaskSubmit }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  return (
    <div className="p-6 bg-blue-500 rounded-md shadow flex flex-col gap-2">
      {/* Input do título */}
      <Input
        type="text"
        placeholder="Digite o título da tarefa"
        className="w-full rounded-md bg-amber-100 p-2 text-sm text-black border border-slate-400 px-4 py-2 focus:outline-none focus:border-blue-500"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />

      {/* Input da descrição */}
      <input
        type="text"
        className="bg-amber-500 p-1 border-shadow"
        placeholder="Digite a descrição da tarefa"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />

      {/* Botão de adicionar tarefa */}
      <button
        //vai pegart o titlee e description variaveis state
        onClick={() => {
          // verificar se o titlo e descricao estão preenchidos
          // trim() tira os espaços em branco
          if (!title.trim() || !description.trim()) {
            return alert("preencha o título e a descrição da tarefa");
          }
          onAddTaskSubmit(title, description);
          setTitle("");
          setDescription("");
        }}
        className="p-2 rounded-md text-amber-500 font-bold font-sans"
      >
        Adicionar
      </button>
    </div>
  );
}
export default AddTask;
