import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import ItemDetail from "./ItemDetail";

function ItemDetailContainer() {
  const [item, setItem] = useState();
  const { id } = useParams();

  useEffect(() => {

  const TimeLost = () => {
    return new Promise((resolve, reject) => {
      fetch(`https://dummyjson.com/products/${id}`)
        .then((res) => res.json())
        .then((data) => {
          setTimeout(() => {
            resolve(data);
          }, 3000);
        })
        .catch((err) => reject(err));
    });
  };

  TimeLost().then((data) => setItem(data));
}, [id]);

  return <ItemDetail item={item} />;
}

export default ItemDetailContainer;