import { useCards } from "../Pages/Stores/Stores";
import Card from "../Components/Cards";
import { Home, User, Settings, LayoutDashboard } from "lucide-react";

export default function Dashboard() {
  const { columns, addToEmptyColumn } = useCards();

  const handleDropOnEmpty = (e, toColumn) => {
    e.preventDefault();
    const dragIndex = Number(e.dataTransfer.getData("dragIndex"));
    const fromColumn = e.dataTransfer.getData("fromColumn");

    if (fromColumn && fromColumn !== toColumn) {
      addToEmptyColumn(fromColumn, toColumn, dragIndex);
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-white p-6 shadow-xl">
        <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
          <LayoutDashboard className="w-6 h-6 text-blue-400" />
          My Dashboard
        </h2>

        <ul className="space-y-4 mt-3">
          <li className="flex items-center gap-3 cursor-pointer hover:text-blue-400 transition">
            <Home className="w-5 h-5" /> Home
          </li>
          <li className="flex items-center gap-3 cursor-pointer hover:text-blue-400 transition">
            <User className="w-5 h-5" /> Profile
          </li>
          <li className="flex items-center gap-3 cursor-pointer hover:text-blue-400 transition">
            <Settings className="w-5 h-5" /> Settings
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-auto">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">
          Welcome Back 👋
        </h1>

        <div className="flex gap-8">
          {/* Column 1 */}
          <div
            className="flex flex-col gap-4 p-4 bg-white rounded-lg shadow-md min-h-[300px] w-1/2"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => handleDropOnEmpty(e, "column1")}
          >
            <h2 className="text-xl font-semibold mb-4">Column 1</h2>
            {columns.column1.map((card, index) => (
              <Card
                key={card.id}
                card={card}
                index={index}
                columnId="column1"
              />
            ))}
          </div>

          {/* Column 2 */}
          <div
            className="flex flex-col gap-4 p-4 bg-white rounded-lg shadow-md min-h-[300px] w-1/2"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => handleDropOnEmpty(e, "column2")}
          >
            <h2 className="text-xl font-semibold mb-4">Column 2</h2>
            {columns.column2.map((card, index) => (
              <Card
                key={card.id}
                card={card}
                index={index}
                columnId="column2"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
