import { Link } from "react-router-dom";

function NotFound() {
    return (
        <div>
            <h1>404 - page not found</h1>
            <p>Page does not exist.</p>
            <Link to="/">Back to Home</Link>
        </div>
    );
}
export default NotFound;
