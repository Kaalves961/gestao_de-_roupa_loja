// Seletores do DOM
const cartBtn = document.getElementById('cart-btn');
const closeCart = document.getElementById('close-cart');
const cartSidebar = document.getElementById('cart-sidebar');
const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');

let cart = [];

// Abrir e Fechar Carrinho
cartBtn.addEventListener('click', () => {
    cartSidebar.classList.add('open');
});

closeCart.addEventListener('click', () => {
    cartSidebar.classList.remove('open');
});

// Adicionar produto ao carrinho
addToCartButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const name = button.getAttribute('data-name');
        const price = parseFloat(button.getAttribute('data-price'));
        
        addItemToCart(name, price);
        
        // Efeito visual rápido de abertura para feedback do usuário
        cartSidebar.classList.add('open');
    });
});

function addItemToCart(name, price) {
    // Verifica se já existe no carrinho
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name, price, quantity: 1 });
    }
    
    updateCartUI();
}

// Atualizar a Interface do Carrinho
function updateCartUI() {
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-msg">Seu carrinho está vazio.</p>';
        cartCount.innerText = '0';
        cartTotal.innerText = 'R$ 0,00';
        return;
    }
    
    let total = 0;
    let totalItems = 0;
    
    cart.forEach(item => {
        total += item.price * item.quantity;
        totalItems += item.quantity;
        
        const itemElement = document.createElement('div');
        itemElement.style.display = 'flex';
        itemElement.style.justifyContent = 'space-between';
        itemElement.style.marginBottom = '15px';
        itemElement.style.borderBottom = '1px solid #eee';
        itemElement.style.paddingBottom = '10px';
        
        itemElement.innerHTML = `
            <div>
                <h4 style="font-size: 14px; margin-bottom: 5px;">${item.name}</h4>
                <small style="color: #666;">Qtd: ${item.quantity} x R$ ${item.price.toFixed(2)}</small>
            </div>
            <span style="font-weight: bold; color: #2d005f;">R$ ${(item.price * item.quantity).toFixed(2)}</span>
        `;
        
        cartItemsContainer.appendChild(itemElement);
    });
    
    cartCount.innerText = totalItems;
    cartTotal.innerText = `R$ ${total.toFixed(2)}`;
}