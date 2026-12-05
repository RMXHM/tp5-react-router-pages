import { useNavigate } from "react-router-dom";
function About (){
const navigate = useNavigate();


 const backHome = () =>{

navigate("/");

        };
    return(

<div>

<button onClick={backHome}>back to home </button>

</div>
    );
}

export default About ;
