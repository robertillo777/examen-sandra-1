document.addEventListener('DOMContentLoaded', function() {
    const registroForm = document.getElementById('registroForm');
    if (registroForm) {
        registroForm.addEventListener('submit', function(e) {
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
            
            revisar('nombre', 'errorNombre', val => val.trim() === '', '¡Pon tu nombre!');
            revisar('apellidos', 'errorApellidos', val => val.trim() === '', 'Faltan apellidos.');
            const telFormato = /^\d{3}\s\d{2}\s\d{2}\s\d{2}$/;
            revisar('telefono', 'errorTelefono', val => !telFormato.test(val.trim()), 'Teléfono formato incorrecto.');
            revisar('password', 'errorPassword', val => val.length < 8, 'Mínimo 8 caracteres.');
            
            const intereses = document.querySelectorAll('input[name="interes"]:checked');
            const errorIntereses = document.getElementById('errorIntereses');
            if (intereses.length === 0) {
                errorIntereses.style.display = 'block'; ok = false;
            } else {
                errorIntereses.style.display = 'none';
            }

            const acepto = document.getElementById('acepto');
            const errorAcepto = document.getElementById('errorAcepto');
            if (!acepto.checked) {
                errorAcepto.style.display = 'block'; ok = false;
            } else {
                errorAcepto.style.display = 'none';
            }

            if (ok) {
                alert('¡Formulario Válido! Cuenta creada.');
            }
        });
    }

    const libroSelect = document.getElementById('libroSelect');
    const precioBaseInput = document.getElementById('precioBase');
    const resultadoInput = document.getElementById('resultado');

    if (libroSelect) {
        libroSelect.addEventListener('change', function() {
            const precio = this.value; 
            if (precio) {
                precioBaseInput.value = parseFloat(precio).toFixed(2);
            } else {
                precioBaseInput.value = '';
            }
            resultadoInput.value = '';
        });
    }

    window.calcularPrecio = function() {
        const base = parseFloat(precioBaseInput.value);
        const iva = parseFloat(document.getElementById('iva').value);

        if (isNaN(base) || base <= 0) {
            alert("Selecciona un libro primero.");
            resultadoInput.value = '';
            return; 
        }

        const totalIva = base * iva;
        const totalFinal = base + totalIva;

        resultadoInput.value = totalFinal.toFixed(2) + ' €';
    };

});