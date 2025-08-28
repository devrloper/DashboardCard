import { useRef } from "react";
import { useCards } from "../Pages/Stores/Stores";

export default function Card({ card, index, columnId }) {
  const ref = useRef(null);
  const { moveCard } = useCards();

  const handleDragStart = (e) => {
    e.dataTransfer.setData("dragIndex", index);
    e.dataTransfer.setData("fromColumn", columnId);
  };

  const handleDrop = (e) => {
    const dragIndex = Number(e.dataTransfer.getData("dragIndex"));
    const fromColumn = e.dataTransfer.getData("fromColumn");
    const toColumn = columnId;

    moveCard(fromColumn, toColumn, dragIndex, index);
  };



  return (
    <div
      ref={ref}
      draggable
      onDragStart={handleDragStart}
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
      className="w-64 p-5 bg-white rounded-2xl shadow-md border border-gray-200 
                 cursor-grab select-none transform transition 
                 hover:scale-105 hover:shadow-xl hover:border-blue-400"
    >
      <h3 className="font-bold text-lg text-gray-800 mb-2">{card.title}</h3>

      <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-100">
        <p className="text-sm text-gray-700">{card.desc}</p>
      </div>
    </div>
  );
}
