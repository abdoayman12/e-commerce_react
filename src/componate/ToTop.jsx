import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

function ToTop() {
    const {pathname} = useLocation();
    useEffect(() =>{
        scrollTo({top: 0});
    }, [pathname]);
    return null;
}

export default ToTop
