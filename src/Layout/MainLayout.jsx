import { useLocation } from "react-router-dom";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { AppRouter } from "../Router/AppRouter";





export const MainLayout = () => {

  let location=useLocation()
  let hideComponent=['/','/Signup','/Login']
  let componentView=hideComponent.includes(location.pathname)


  return (
    <>
    {!componentView && <Header/>}
      <AppRouter />
      {!componentView && <Footer/>}
    </>
  )
}