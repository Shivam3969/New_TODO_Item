import Head from "./component/head";
import Input from "./component/input";
import Todoitems from "./component/itemcon";
import TodoItemContextProvider from "./store/context";





function App() {
  return (
<TodoItemContextProvider>
      <div
        style={{
          height: "auto",
          width: "65%",
          border: "3px solid purple",
          margin: "10px auto",
          borderRadius: "20px",
        }}
      >
        <Head />
        <Input/>
        <Todoitems />
      </div>
      </TodoItemContextProvider>


  );
}

export default App;
