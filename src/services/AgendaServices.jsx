const agendasServices = {}
const username = "Erick";
const url = 'https://playground.4geeks.com/contact'


agendasServices.newContact = async (name, phone, email, address) => {
    try {
        const resp = await fetch(url + "/agendas/" + username + "/contacts", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                "name": name,
                "phone": phone,
                "email": email,
                "address": address
            })
        });
        if (!resp.ok) {
            throw new Error(`${resp.status} ${resp.statusText}`);
        }
        const data = await resp.json();
        return data;

    } catch (error) {
        console.log('error recibido --//--> ', error);
    }
};



agendasServices.getUserAgenda = async () => {
    try {
        const resp = await fetch(url + "/agendas/" + username);
        if (!resp.ok) throw new Error('error fetching agendas');
        const data = await resp.json();
        return data;
    } catch (error) {
        console.log("Agenda no encontrada, creando nueva...");
        try {
            const newAgenda = await agendasServices.newUser();
            return newAgenda;
        } catch (creationError) {
            console.log("Error al crear la agenda:", creationError);
            return creationError;
        }
    }
};

agendasServices.newUser = async () => {
    try {
        const resp = await fetch(url + "/agendas/" + username, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!resp.ok) throw new Error('Agenda ya existe o error al crearla');

        const data = await resp.json();
        return data;

    } catch (error) {
        console.log("Error al crear la agenda:", error);
        try {
            const fallback = await agendasServices.getUserAgenda();
            return fallback;
        } catch (fallbackError) {
            console.log("Error al obtener la agenda existente:", fallbackError);
            return fallbackError;
        }
    }
};


agendasServices.getUserContacts = async () => {
    try {
        const resp = await fetch(url + '/agendas/' + username + "/contacts")
        if (!resp.ok) throw new Error('error fetching agendas')
        const data = await resp.json();
        return data
    } catch (error) {
        console.log(error)
        return error
    }

}

agendasServices.handleDeleteContact = async (id) => {
    try {
        const resp = await fetch(url + '/agendas/' + username + "/contacts/" + id, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        })
        if (!resp.ok) throw new Error("Error al eliminar contacto");
        return true;

    } catch (error) {
        console.error("error al eliminar:", error);
        return false;
    }
}
///////5 parametros... creo que es la primera vez que hago una funcion con tantos, quizas podria pasar un objeto? but HOW

agendasServices.handleEditContact = async (id, name, phone, email, address) => {
    try {
        const resp = await fetch(url + '/agendas/' + username + "/contacts/" + id, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                "name": name,
                "phone": phone,
                "email": email,
                "address": address
            })
        })
        if (!resp.ok) throw new Error("Error al editar contacto");
        return true;

    } catch (error) {
        console.error("error al eliminar:", error);
        return false;
    }
}




export default agendasServices