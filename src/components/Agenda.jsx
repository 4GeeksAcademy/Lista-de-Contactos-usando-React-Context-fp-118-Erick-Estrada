import React, { useEffect } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import agendasServices from "../services/AgendaServices.jsx";
import { Link } from "react-router-dom";

const Agenda = () => {
    const { store, dispatch } = useGlobalReducer();

    useEffect(() => {
        if (!store.agendas || store.agenda.length === 0) {
            agendasServices.getUserAgenda().then(data => dispatch({ type: 'saveAgendas', payload: { agendas: data.contacts } }))
        }
    }, [])

    const handleDelete = async (id) => {
        const success = await agendasServices.handleDeleteContact(id);
        if (success) {
            dispatch({ type: "DELETE_CONTACT", payload: id });
        }
    };



    return <div className="container">

        {store.agenda?.map(el => <div className="container border d-flex" key={el.id}>
            <div><img src="src/assets/img/icono.webp" alt="" /></div>
            <div className="container d-flex align-items-start">
                <ul className="list-group list-group-flush my-2 no-bullets">
                    <li className="rounded my-1 mx-2 fw-bold fs-3 d-flex justify-content-between align-items-center">
                        {el.name} <span>
                            <Link to={`/edit/${el.id}`}>   {/*un link con id, waos, que loco*/}
                                <span className="fa-solid fa-pencil fs-5 mx-5 pointer"></span> {/*el icono se vuelve azul por estar dentro de un link, interesante*/}
                            </Link>{/*Quizas debi hacer una pagina aparte para editar? */}
                            <span className="fa-solid fa-trash-can fs-5 mx-5 pointer text-danger" data-bs-toggle="modal" data-bs-target="#exampleModal" onClick={() => handleDelete(el.id)}></span>
                        </span>
                    </li>
                    <li className="rounded my-1 mx-0">
                        <span className="fa-solid fa-phone-flip mx-2"></span>
                        {el.phone}</li>
                    <li className="rounded my-1 ">
                        <span className="fa-solid fa-location-dot mx-2"></span>
                        {el.address}</li>
                    <li className="rounded my-1">
                        <span className="fa-solid fa-envelope mx-2"></span>
                        {el.email}</li>
                </ul>
            </div>
        </div>
        )
        }

    </div >
}

export default Agenda;