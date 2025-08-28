// store/CardContext.jsx
import { createContext, useContext, useState } from "react";

const CardContext = createContext();

export const useCards = () => useContext(CardContext);

export const CardProvider = ({ children }) => {
  const [columns, setColumns] = useState({
    column1: [
    { id: 1, title: "Card 1", desc:"This is card 1. It contains more detailed information so that the user can easily understand the purpose of this card. You can drag and drop it anywhere on the dashboard."},
    { id: 2, title: "Card 2", desc:"This is card 2. It contains more detailed information so that the user can easily understand the purpose of this card. You can drag and drop it anywhere on the dashboard." },
    { id: 3, title: "Card 3", desc:"This is card 3. It contains more detailed information so that the user can easily understand the purpose of this card. You can drag and drop it anywhere on the dashboard."  },
    { id: 4, title: "Card 4", desc:"This is card 4. It contains more detailed information so that the user can easily understand the purpose of this card. You can drag and drop it anywhere on the dashboard."},
  ],
  column2:[],
});

   const moveCard = (fromCol, toCol, dragIndex, hoverIndex) => {
    if (fromCol === toCol) {
      // Reorder in same column
      const updated = [...columns[fromCol]];
      const [moved] = updated.splice(dragIndex, 1);
      updated.splice(hoverIndex, 0, moved);
      setColumns({ ...columns, [fromCol]: updated });
    } else {
      // Move between columns
      const fromList = [...columns[fromCol]];
      const toList = [...columns[toCol]];
      const [moved] = fromList.splice(dragIndex, 1);
      toList.splice(hoverIndex, 0, moved);
      setColumns({
        ...columns,
        [fromCol]: fromList,
        [toCol]: toList,
      });
    }
  };

  const addToEmptyColumn = (fromCol, toCol, dragIndex) => {
    const fromList = [...columns[fromCol]];
    const toList = [...columns[toCol]];
    const [moved] = fromList.splice(dragIndex, 1);
    toList.push(moved);

    setColumns({
      ...columns,
      [fromCol]: fromList,
      [toCol]: toList,
    });
  };

  return (
    <CardContext.Provider value={{ columns, moveCard, addToEmptyColumn }}>
      {children}
    </CardContext.Provider>
  );
};
 