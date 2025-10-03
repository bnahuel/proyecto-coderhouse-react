import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyDck0ENZE6Tu5eBj2Sxm4p6HFREL7uR4yk",
  authDomain: "nahuelberon-react-coderhouse.firebaseapp.com",
  projectId: "nahuelberon-react-coderhouse",
  storageBucket: "nahuelberon-react-coderhouse.appspot.com",
  messagingSenderId: "864639390055",
  appId: "1:864639390055:web:3128affd228c3285a55fc2"
};

export const app = initializeApp(firebaseConfig);