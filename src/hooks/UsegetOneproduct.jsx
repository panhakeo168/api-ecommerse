import axios from "axios";
import React, { useEffect, useState } from "react";

const UsegetOneproduct = (id) => {
  const [data, setData] = useState([]);
  const [realtedid, setRealatedid] = useState([]);
  const [isloading, setLoading] = useState(true);
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`https://fakestoreapi.com/products/${id}`);
        setData(res.data);
        const related = await axios.get(
          `https://fakestoreapi.com/products/category/${res.data.category}`,
        );
        setRealatedid(related.data.filter((item) => item.id !== res.data.id));
      } catch (error) {
        console.log("Error", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);
  return {
    data,
    isloading,
    realtedid,
  };
};

export default UsegetOneproduct;
