import React, { useContext } from "react";
import { ItemContext } from "../store/context";

function Item({ workName, workDate }) {
  const { deleteBtnHandler } = useContext(ItemContext);

  return (
    <div className="row m-2">
      <div className="col-md-6">
        <h4 className="text-success">{workName}</h4>
      </div>
      <div className="col-md-4">
        <h5>{workDate}</h5>
      </div>
      <div className="col-md-2 d-flex align-items-center">
        <button className="del_btn" onClick={() => deleteBtnHandler(workName)}>
          Del
        </button>
      </div>
    </div>
  );
}

export default Item;
