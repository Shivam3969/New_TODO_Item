import { useRef,useContext} from "react";
import { ItemContext } from "../store/context";
function Input() {

  // UseConttext Use Here......................................
  let {onMouseHandler}=useContext(ItemContext)
  
  // useRef for input values..........................
  let WorkRef = useRef();
  let DateRef = useRef();

  let onClickHandler = (e) => {
    e.preventDefault();
    let newItem = WorkRef.current.value;
    let newDate = DateRef.current.value;
    onMouseHandler(newItem, newDate);

    WorkRef.current.value = "";
DateRef.current.value = "";

  };

  return (
    <div className="row m-2">
      <div className="col-md-6">
        <input
          type="text"
          placeholder="Enter Your Work"
          style={{ height: "40px", width: "95%", paddingLeft: "20px" }}
          ref={WorkRef}
        />
      </div>
      <div className="col-md-4">
        <input
          type="date"
          style={{ height: "40px", width: "90%" }}
          ref={DateRef}
        />
      </div>
      <div className="col-md-2 d-flex align-items-center">
        <button className="Main_btn" onClick={onClickHandler}>
          Add
        </button>
      </div>
    </div>
  );
}

export default Input;
