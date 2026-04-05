let cart = [];

// Formatear moneda COP
const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        minimumFractionDigits: 0
    }).format(price);
};

// Agregar al carrito
function addToCart(name, price) {
    // Verificar si ya existe
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCartUI();
    showToast(`Agregaste: ${name}`);
}

// Modificar cantidad (sumar o restar)
function changeQuantity(name, change) {
    const itemIndex = cart.findIndex(item => item.name === name);
    
    if (itemIndex > -1) {
        cart[itemIndex].quantity += change;
        
        // Si la cantidad llega a 0, se elimina del carrito
        if (cart[itemIndex].quantity <= 0) {
            cart.splice(itemIndex, 1);
        }
    }
    updateCartUI();
}

// Actualizar la interfaz del carrito (contador y modal)
function updateCartUI() {
    // 1. Actualizar burbuja del icono flotante
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').innerText = totalItems;

    // 2. Actualizar lista dentro del modal
    const cartItemsContainer = document.getElementById('cart-items');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-msg">Tu carrito está vacío.</p>';
        document.getElementById('cart-total').innerText = '$0';
        return;
    }

    let html = '';
    let totalPrice = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        totalPrice += itemTotal;

        html += `
            <div class="cart-item">
                <div class="item-info">
                    <h4>${item.name}</h4>
                    <div class="controls">
                        <button class="btn-qty" onclick="changeQuantity('${item.name}', -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="btn-qty" onclick="changeQuantity('${item.name}', 1)">+</button>
                    </div>
                </div>
                <div class="item-price">
                    ${formatPrice(itemTotal)}
                </div>
            </div>
        `;
    });

    cartItemsContainer.innerHTML = html;
    document.getElementById('cart-total').innerText = formatPrice(totalPrice);
}

// Modal Toggle
function openModal() {
    document.getElementById('checkout-modal').classList.add('active');
}

function closeModal() {
    document.getElementById('checkout-modal').classList.remove('active');
}

// Enviar pedido por WhatsApp
function sendOrder() {
    if (cart.length === 0) {
        alert("¡Tu carrito está vacío! Agrega algunas hamburguesas primero.");
        return;
    }

    const phone = "573244652909"; // Número de Raíces Burger (+57 Colombia)
    
    let message = "*PARA LA TOMA DE SU PEDIDO POR FAVOR SEGUIR LAS INSTRUCCIONES*\n\nMe indicas por favor:\n\n* nombre y precio del pedido (¡Generado por la web!):\n";
    
    let totalPrice = 0;
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        totalPrice += itemTotal;
        message += `  - ${item.quantity}x ${item.name} (${formatPrice(itemTotal)})\n`;
    });

    message += `  *(Total de su compra: ${formatPrice(totalPrice)})*\n\n`;
    message += `* número de celular al cual podamos llamar:\n\n* dirección exacta (en caso de pasar a recoger informarlo):\n\n* nombre de la persona:\n\n• Indicar si desea bolsita de tártara y piña para llevar (Sí / No):\n\n`;
    message += `*OJO 👁️: DESPUES DE ASIGNAR EL TURNO NO SE CORRIGE NI SE AGREGAN COSAS AL PEDIDO, SI DESEA AGREGAR O CAMBIAR ALGO PIERDE SU TURNO*`;

    // Codificar mensaje para URL
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phone}?text=${encodedMessage}`;

    // Abrir ventana de WhatsApp
    window.open(whatsappUrl, '_blank');
}

// Feedback visual simple al agregar
function showToast(msg) {
    // Si quisieras agregar una animación de que se agregó exitosamente
    let oldToast = document.querySelector('.toast');
    if(oldToast) oldToast.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.cssText = `
        position: fixed; top: 20px; right: 20px; 
        background-color: var(--primary); color: white;
        padding: 15px 25px; border-radius: 8px; z-index: 9999;
        font-family: var(--font-heading); font-size: 1.1rem;
        box-shadow: 0 4px 15px rgba(0,0,0,0.4);
        transition: opacity 0.5s ease;
    `;
    toast.innerText = msg;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 500);
    }, 2000);
}
