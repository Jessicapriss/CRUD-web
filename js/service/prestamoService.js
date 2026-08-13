// URL de la API o Endpoint
const API_URL = "https://retoolapi.dev/iLiv8Q/data/"

// Función para obtener datos de la API
export async function getPrestamo() {
    try {
        const response = await fetch(API_URL); // GET por defecto

        if (!response.ok) {
            throw new Error("Error al obtener prestamos");
        }

        const prestamos = response.json(); // Convertimos la respuesta de la API a JSON

        return prestamos; // Enviamos el JSON al controller
    }
    catch (error) {
        console.error("Error al obtener prestamos: " + error);
        throw error; // Propagar el error al Trycatch

    }
}

// Función para agregar registros
export async function addPrestamo(prestamo) {
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(prestamo)
        });

        if (!response.ok) {
            throw new Error("Error al agregar el registro: " + response.status + "" + response.statusText)
        }

        const newPrestamo = await response.json();

        return newPrestamo; // Retornamos el nuevo registro al controller
    }
    catch (error) {
        console.error("Error al agregar el registro: " + error);
        throw error;
    }
}

// Función para borrar
export async function deletePrestamo(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Error al eliminar el prestamo');
        }

        return true;

    } catch (error) {
        console.error('Error al eliminar prestamo: ', error);
        throw error;
    }
}

//Función para llamar a un registro específico
export async function getPrestamos(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`); //GET por defecto

        if (!response.ok) {
            throw new Error("Error al obtener al obtener prestamo: " + response.statusText);
        }

        const prestamo = await response.json();
        return prestamo; //Retornamos el JSON al controller
    }
    catch (error) {
        console.error(error);
        throw error;
    }
}

//Función para actualizar registros
export async function updatePrestamo(id, prestamo) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type":"application/json"
            },
            body: JSON.stringify(prestamo)
        });

        if(!response.ok){
            throw new Error("Error al actualizar prestamo: " + response.statusText);
        }

        const updatedPrestamo = await response.json();
        return updatedPrestamo; //Retornamos al prestamo actualizado al controller
    }
    catch (error) {
        console.error(error);
        throw error;
    }
}