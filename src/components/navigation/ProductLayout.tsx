import {NavLink, Outlet} from "react-router-dom";
import {Paths} from "../../utils/paths.ts";


const ProductLayout = () => {
    return (
        <div>
            <nav>
                <ul className={"nav-list"}>
                    <li>
                        <NavLink to={Paths.BREAD}>Bread</NavLink>
                    </li>
                    <li>
                        <NavLink to={Paths.DAIRY}>
                            Dairy
                        </NavLink>
                    </li>
                </ul>
            </nav>
            <Outlet/>
        </div>
    );
};

export default ProductLayout;