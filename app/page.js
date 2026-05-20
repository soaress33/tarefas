import Image from "next/image";
import ArquiteturaModal from "../components/arquiteturaModal";
import btnCadastrar from "@/components/btnCadastrar";

export default function Home() {
  return (
    <div className="flex flex-col flex-1  items-center bg-zinc-50 font-sans ">
      <div className="border-b-2 px-15 py-5  border-gray-300 items-center justify-between h-full w-full flex">
        <div className=" text-4xl ">
          <h1 className="text-black">Minhas Tarefas</h1> 
          <p className="text-xl text-gray-400">0 Tarefas no total</p> 
        </div>
        <div className="">
          <ArquiteturaModal titulo="Nova Tarefa" textoBotao="+ Nova Tarefa"/>
        </div>

        

        
      


      </div>  
    </div>
  );
}
