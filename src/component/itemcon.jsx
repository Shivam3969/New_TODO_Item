import React, { useContext } from "react";
import { ItemContext } from "../store/context";

function TodoItems() {
  const { currentTask, deleteBtnHandler } = useContext(ItemContext);

  return (
    <ul style={{listStyle:"none"}}>
      {currentTask.map((item) => 
      (
        <li >
          <div className="row m-2">
            <div className="col-md-6">
              <h4 className="text-success">{item.name}</h4>
            </div>
            <div className="col-md-4">
              <h5>{item.Date}</h5>
            </div>
            <div className="col-md-2 d-flex align-items-center">
              <button
                className="del_btn"
                onClick={() => deleteBtnHandler(item.Uncid)}>
              Del
              </button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default TodoItems;
