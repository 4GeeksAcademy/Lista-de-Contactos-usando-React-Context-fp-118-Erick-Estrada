import { useEffect } from "react";
import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { Link } from "react-router-dom";
import agendasServices from "../services/AgendaServices.jsx";
import Agenda from "../components/Agenda.jsx";

export const Home = () => {

	const { store, dispatch } = useGlobalReducer()

	return (
		<div className="text-center">
			<div className="d-flex justify-content-end mx-5 marg">
				 <Link to="/newcontact">
				<button className="btn btn-success mx-5">Add new contact</button>
				 </Link>
			</div>
			<Agenda/>
		</div>
	);
};
/////////esta pagina es la pagina principal que muestra la agenda de contactos
/////////como es que logre que funcionara?
/////////cuando me daba error solo me reia por lo que salia... coloca mal el link de la pagina e imagina que eso te sale cada vez que me daba error
/////////lo peor es que no se porque me enseñaba esa imagen cuando me daba error jajajajaja