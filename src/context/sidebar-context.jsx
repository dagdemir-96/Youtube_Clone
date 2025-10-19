import { createContext , useContext, useState} from "react";
//context yapısının kurulumu
 export const SidebarContext=createContext();

 //sağlayıcı componen tanımlama(hoc)
  export const SidebarProvider=({children})=>{
const [isCollapsed,setIsCollapsed]=useState(true);
const toggleSidebar=()=>{
    setIsCollapsed(!isCollapsed);
};

    return <SidebarContext.Provider value={{isCollapsed,toggleSidebar}}>
        {children}
    </SidebarContext.Provider>;
  };

  //custum hook:kendi hookumuzu yazma
  export const useSidebar=() =>{
    //context yapısına abone ol
    const context=useContext(SidebarContext);
    //veriler gelmediye hata fırlat
    if(!context){
        throw new Error("Provider ile app i sarmalayın");
    }

    //verileri return et
    return context;
  }