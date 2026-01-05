// import { createContext } from "react"
// import { Child } from "./child";

// export const dataContext=createContext();

// export const Parent =()=>{
//     const data='Akshitha'



//     return(
//         <>
//        <dataContext.Provider value={data}>
//          <center>
//         <h1>This is Parent Component</h1>
//         <Child/>
//         </center>
//        </dataContext.Provider>
//         </>
//     )
// }


import { createContext } from "react"
import { Child } from "./Child";

export const dataContext = createContext();

export const Parent = () => {


    const mobiles = [
        { id: 1, title: "iPhone", desc: "Apple’s flagship phone", img: "/iphone.webp", price: 80000 },
        { id: 2, title: "Vivo", desc: "High-performance Android phone", img: "/vivo.webp", price: 25000 },
        { id: 3, title: "IQOO", desc: "Classic durable smartphone", img: "/IQOO.webp", price: 18000 },
        { id: 4, title: "Pixel", desc: "Google’s clean Android experience", img: "/pixel.webp", price: 70000 },
        { id: 5, title: "Oppo", desc: "Apple’s flagship phone", img: "/oppo.webp", price: 80000 },
        { id: 6, title: "Realme", desc: "High-performance Android phone", img: "/realme.webp", price: 25000 },
        { id: 7, title: "IQOO", desc: "Classic durable smartphone", img: "/IQOO2.webp", price: 18000 },
        { id: 8, title: "Samsung", desc: "Google’s clean Android experience", img: "/samsung.webp", price: 70000 },
    ];

    return (
        <>
            <dataContext.Provider value={mobiles}>
                <center>
                    <Child />
                </center>
            </dataContext.Provider>
        </>
    )
}