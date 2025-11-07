
document.getElementById('registroForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    let ok = true;
    

    function revisar(idCampo, idError, condicion, mensaje) {
        const campo = document.getElementById(idCampo);
        const error = document.getElementById(idError);
        
        if (condicion(campo.value)) {
            error.style.display = 'block';
            error.textContent = mensaje;
            ok = false;
        } else {
            error.style.display = 'none';
        }
    }
    
    revisar('nombre', 'errorNombre', val => val.trim() === '', 'El nombre es obligatorio.');
    revisar('apellidos', 'errorApellidos', val => val.trim() === '', 'Los apellidos son obligatorios.');

    const telFormato = /^\d{3}\s\d{2}\s\d{2}\s\d{2}$/;
    revisar('telefono', 'errorTelefono', val => !telFormato.test(val.trim()), 'Formato incorrecto (Ej: 123 45 67 89).');

    revisar('password', 'errorPassword', val => val.length < 8, 'Debe tener 8 o más caracteres.');
    
    const intereses = document.querySelectorAll('input[name="interes"]:checked');
    const errorIntereses = document.getElementById('errorIntereses');
    if (intereses.length === 0) {
        errorIntereses.style.display = 'block';
        ok = false;
    } else {
        errorIntereses.style.display = 'none';
    }
    const acepto = document.getElementById('acepto');
    const errorAcepto = document.getElementById('errorAcepto');
    if (!acepto.checked) {
        errorAcepto.style.display = 'block';
        ok = false;
    } else {
        errorAcepto.style.display = 'none';
    }

    if (ok) {
        alert('✅ ¡Cuenta creada con éxito! Puedes seleccionar tus libros.');
    }
});

const libroSelect = document.getElementById('libroSelect');
const precioBaseInput = document.getElementById('precioBase');
const resultadoInput = document.getElementById('resultado');

libroSelect.addEventListener('change', function() {
    const precio = this.value; 
    if (precio) {
        precioBaseInput.value = parseFloat(precio).toFixed(2);
    } else {
        precioBaseInput.value = '';
    }
    resultadoInput.value = '';
});

function calcularPrecio() {
    const base = parseFloat(precioBaseInput.value);
    const iva = parseFloat(document.getElementById('iva').value); // 0.10 o 0.21

    if (isNaN(base) || base <= 0) {
        alert("Por favor, selecciona un libro válido primero.");
        resultadoInput.value = '';
        return; 
    }

    const totalIva = base * iva;
    const totalFinal = base + totalIva;

    resultadoInput.value = totalFinal.toFixed(2) + ' €';
}

window.calcularPrecio = calcularPrecio;