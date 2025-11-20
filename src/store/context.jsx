import { createContext, useContext, useReducer } from "react";
export let ItemContext=createContext();


// Reducer function
let todoReducer = (CurrentValItem, action) => {
  if (action.type == "NEW_ITEM") 
  {
    return [
      ...CurrentValItem,
      { name: action.payload.newTask, Date: action.payload.newDate },
    ];
  } 
  else if (action.type == "DELETE_ITEM") 
  {
   return CurrentValItem.filter(item => item.Uncid !== action.payload);
  }

  return CurrentValItem;
};

let TodoItemContextProvider=({children})=>{    
let [currentTask, dispatchItem]=useReducer(todoReducer,[]);

  // Handler to add new item....................................
  let onMouseHandler=(newTask, newDate) => 
  {
   let TodoAction={
      type: "NEW_ITEM",
      payload:{ newTask, newDate },
    };
     dispatchItem(TodoAction);
  };

 

  // Handler to delete an item........................................
let deleteBtnHandler=(Uncid) => 
{
   let delAction=
  {
    type: "DELETE_ITEM",
    payload:Uncid,
  };

  dispatchItem(delAction);
};
return  <ItemContext.Provider value={{ currentTask, onMouseHandler, deleteBtnHandler }}>
{children}
</ItemContext.Provider>
}
export default TodoItemContextProvider;