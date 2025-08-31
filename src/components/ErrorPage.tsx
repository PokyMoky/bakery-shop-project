import {useLocation, useNavigate} from "react-router-dom";
import {useEffect} from "react";

const ErrorPage = () => {
    const navigate = useNavigate();
    const {pathname} = useLocation();

    useEffect(() => {
        navigate(pathname === "/error" ? "/" : "/error");
    }, []);

    return (
        <div>
            <p>Something went wrong while trying to retrieve the page.</p>
        </div>
    );
};

export default ErrorPage;