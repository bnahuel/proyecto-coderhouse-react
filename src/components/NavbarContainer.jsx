import { useEffect, useState } from "react";
import { getCategories } from "../firebase/db";
import NavBarMenu from "./NavBarMenu";


function NavBarContainer () {
    const [categories, setCategories] = useState([])

    useEffect(() => {
  console.log("Ejecutando useEffect de NavBarContainer...");

  getCategories()
    .then(data => {
      console.log("categorías desde Firestore:", data);
      setCategories(data);
    })
    .catch(err => {
      console.error("Error al obtener categorías:", err);
    });
}, []);

    return <NavBarMenu categories={categories}/>
}

export default NavBarContainer