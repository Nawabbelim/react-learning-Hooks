import { Outlet } from "react-router-dom"
import Footer from "../common/Footer"
import Header from "../common/Header"

export default function RootLayout() {
  return (
    <div>
        <Header/>
        <Outlet/>
        <Footer/>
    </div>
  )
}
