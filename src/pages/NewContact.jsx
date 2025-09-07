
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { useState } from "react";
import agendasServices from "../services/AgendaServices";
import { useEffect } from "react";

export const NewContact = () => {
  const { id } = useParams();
  ////////que es exactamente useparamss????? no se pero me salvo la vida
  const navigate = useNavigate();
  const { store, dispatch } = useGlobalReducer()

  /////esta constante es para los estados de los inputs

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });

  const prevent = (e) => { e.preventDefault() }

  console.log(formData)
  ////////este handlechange captura los cambios de los inputs y lo coloca en el estado
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (id) {
        const updated = await agendasServices.handleEditContact(
          id,
          formData.name,
          formData.phone,
          formData.email,
          formData.address
        );
        if (updated) {
          dispatch({
            type: "UPDATE_CONTACT",
            payload: { id: parseInt(id), ...formData }
          });
        }
      } else {
        const newContact = await agendasServices.newContact(
          formData.name,
          formData.phone,
          formData.email,
          formData.address
        );
        dispatch({ type: "ADD_CONTACT", payload: newContact });
      }

      navigate("/");

    } catch (error) {
      console.log("Error al guardar contacto:", error);
    }
  };

  useEffect(() => {
    if (id) {
      const contact = store.agenda.find(c => c.id === parseInt(id));
      if (contact) {
        setFormData({
          name: contact.name,
          email: contact.email,
          phone: contact.phone,
          address: contact.address
        });
      }
    }
  }, [id, store.agenda]);


  return (
    <div className="container">
      <h1 className="text-center">
        {id ? "Edit Contact" : "Add a New Contact"}
      </h1>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">Full name</label>
          <input type="text" className="form-control" id="name" placeholder="Full Name"
            onChange={handleChange} value={formData.name}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email address</label>
          <input type="email" className="form-control" id="email" placeholder="Enter Email"
            onChange={handleChange} value={formData.email}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="phone" className="form-label">Phone</label>
          <input type="number" className="form-control" id="phone" placeholder="Enter Phone"
            onChange={handleChange} value={formData.phone}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="address" className="form-label">Address</label>
          <input type="text" className="form-control" id="address" placeholder="Enter Address"
            onChange={handleChange} value={formData.address}
          />
        </div>

        <input type="submit" className="d-flex w-100 btn btn-primary" value="crear contact" />

      </form>

      <Link to="/" className="my-5">
        Back home
      </Link>

    </div>
  );
};
////////logre que esta pagina funcione tanto para editar como para crear contactos
/////////el truco esta en el useparams (todavia no se como funciona) y en el useeffect que carga los datos en el estado si es que hay un id en la url
/////////y en el handle submit que decide si editar o crear dependiendo de si hay un id o no
/////////tambien tuve que modificar el reducer y los servicios para que todo funcionara bien
