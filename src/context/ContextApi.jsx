import { useState, useEffect } from "react";
import Context from "./Context";
import axios from "axios";

const ContextApi = ({ children }) => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function viewData() {
      let res = await axios.get("https://dummyjson.com/products");
      setUsers(res.data.products);
    
    }
    viewData();
  }, []);

  return (
    <Context.Provider value={{ users }}>
      {children}
    </Context.Provider>
  );
};

export default ContextApi;
