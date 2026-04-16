import axios from "axios";
import React, { useEffect, useState } from "react";

const UseallProduct = () => {
  const [data, setData] = useState([]);
  const [isloading, setLoading] = useState(true);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("https://fakestoreapi.com/products");
        setData(res.data);
      } catch (error) {
        console.log("Error", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);
  return {
    data,
    isloading,
  };
};

export default UseallProduct;
