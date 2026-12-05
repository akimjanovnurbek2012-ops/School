import "./Header.css"
import HeaderContent from "./HeaderContent"
import HeaderData from "./HeaderData"



function Header(){
    return(
        <header id="header">
            <div className="container">
                <div className="header">
                    <HeaderContent/>
                    <HeaderData/>
                </div>
            </div>
        </header>
    )
}
export default Header