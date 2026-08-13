import { getPrestamo, addPrestamo, deletePrestamo, getPrestamos, updatePrestamo } from "../service/prestamoService.js";

// Referencia a los elementos de la página (DOM)
const tbPrestamo = document.getElementById("tbPrestamo"); // tbody

const idPrestamo = document.getElementById("idPrestamo");
const txtSolicitante = document.getElementById("txtSolicitante");
const Equipo = document.getElementById("Equipo");
const txtFechaPrestamo = document.getElementById("txtFechaPrestamo");
const txtEstado = document.getElementById("txtEstado");
const frmAddPrestamo = document.getElementById("frmAddPrestamo");
const btnAddPrestamo = document.getElementById("btnAddPrestamo");
const btnCancel = document.getElementById("btnCancel");


async function loadPrestamo() {
    try {
        const prestamo = await getPrestamo(); // Si se llama una función asincrona se debe hacer la función asincrona
        tbPrestamo.innerHTML = "";

        prestamo.forEach((prestamos) => {
            tbPrestamo.innerHTML += ` 
            <tr>
                <td>${prestamos.id}</td>
                <td>${prestamos.equipo}</td>
                <td>${prestamos.estado}</td>
                <td>${prestamos.solicitante}</td>
                <td>${prestamos.fechaPrestamo}</td>
                <td>
                    <button class= "btn btn-danger" onclick="removePrestamo(${prestamos.id})">Eliminar</button>
                    <button class= "btn btn-warning" onclick="loadPrestamoData(${prestamos.id})">Editar</button>
                </td>
            </tr>
            `;
        });
    }
    catch (error) {
        alert(error);
        console.error(error);
    }
}

// Llamamos al loadPeople hasta que el dom se ha cargado
document.addEventListener("DOMContentLoaded", async function () {
    await loadPrestamo()
})


frmAddPrestamo.addEventListener("submit", async function (event) {

    // Evitamos que el formulario se envie automaticamente
    // Esto se hace porque debemos validar la información antes
    event.preventDefault();

    // Capturamos los valores que estan en los campos en ese momento
    const id = idPrestamo.value.trim(); //Valor del campo Hidden
    const solicitante = txtSolicitante.value.trim();
    const equipo = Equipo.value.trim();
    const fechaPrestamo = txtFechaPrestamo.value.trim();
    const estado = txtEstado.value.trim();

    // Verificamos que los campos no esten vacios
    if (solicitante == '' || equipo == '' || fechaPrestamo == '' || estado == '') {
        alert('Todos los campos son obligatorios');
        return; // Esto detiene la ejecución del código
    }

    // Creamos el objeto que se le enviara a la API
    // Los atributos del objeto deben ser exactamente los mismos que la API envia
    const prestamo = {
        solicitante: solicitante,
        equipo: equipo,
        fechaPrestamo: fechaPrestamo,
        estado: estado
    }

    try {
        if (id != "") { //Si hay ID, estamos actualizando
            await updatePrestamo(id, prestamo);
            alert("Se ha actualizado el prestamo correctamente");
        }
        else { //Si no hay ID, estamos agregando
            await addPrestamo(prestamo);
            alert('Prestamp guardado correctamente');
        }

        resetForm();

        // Es posible que hayas llamado de forma diferente a esta función 
        await loadPrestamo();

    } catch (error) {
        alert('No se pudo guardar el prestamo: ' + error);
    }

});

function resetForm() {
    frmAddPrestamo.reset(); //Borrar los campos del formulario
    idPrestamo.value = ""; //Eliminar el ID del campo escondido
    btnAddPrestamo.textContent = "Guardar";
    btnCancel.classList.add("d-none");
}

//Enlazamos el botón con resetForm
btnCancel.addEventListener("click", resetForm);

async function removePrestamo(id) {
    const confirmDelete = confirm('Deseas eliminar este prestamo?')

    // Si la persona decide no eliminar al prestamo, se cancela la accion
    if (!confirmDelete) {
        return;
    }

    try {
        await deletePrestamo(id); // Funcion reada en el Service
        alert('Prestamo eliminado correctamente');
        resetForm();
        await loadPrestamo();
    } catch (error) {
        alert('No se pudo eliminar el prestamo')
    }
}

//Función para colocar los valores en los campos del formulario
async function loadPrestamoData(id) {
    try {
        const prestamo = await getPrestamos(id);

        //Llenamos los campos del formulario
        idPrestamo.value = prestamo.id;
        txtSolicitante.value = prestamo.solicitante;
        Equipo.value = prestamo.equipo;
        txtFechaPrestamo.value = prestamo.fechaPrestamo;
        txtEstado.value = prestamo.estado

        btnAddPrestamo.textContent = "Actualizar";
        btnCancel.classList.remove("d-none"); //El botón de Cancelar se mostrará
    }
    catch (error) {
        alert("No se pudo cargar los datos de la persona: " + error);
        console.error(error);
    }
}

window.removePrestamo = removePrestamo;
window.loadPrestamoData = loadPrestamoData;
