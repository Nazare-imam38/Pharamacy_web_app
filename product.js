const root = document.getElementById('root');
const searchBar = document.getElementById('searchBar');
const categoryDropdown = document.getElementById('categoryDropdown');

const products = [
    {
        id: 1,
        image: 'Atorvastatin.jpeg',
        title:  'Atorvastatin',
        price:  '140',
    },

    {
        id: 2,
        image: 'Metformin.jpeg',
        title: 'Metformin',
        price: '70',
    },
    {
        id: 3,
        image: 'Omeprazole.jpeg',
        title: 'Omeprazole',
        price: '110',
    },
    {
        id: 4,
        image: 'Aspirin.jpeg',
        title: 'Aspirin',
        price: '50',
    },
    {
        id: 5,
        image: 'Amlodipine.jpeg',
        title: 'Amlodipine',
        price: '110',
    },
    {
        id: 6,
        image: 'Hydrochlorothiazide.jpeg',
        title: 'Hydrochlorothiazide',
        price: '250',
    },
    {
    id: 7,
    image: 'Amoxicillin.jpeg',
    title: 'Amoxicillin',
    price: '120',
     },
     {
        id: 8,
        image: 'Ibuprofen.jpeg',
        title: 'Ibuprofen',
        price: '800',
         },
         {
            id: 9,
            image: 'Ciprofloxacin.jpeg',
            title: 'Ciprofloxacin',
            price: '150',
         },
         {
            id: 10,
            image: 'Paracetamol.jpeg',
            title: 'Paracetamol',
            price: '60',
         },
         {
            id: 11,
            image: 'Lisinopril.jpeg',
            title: 'Lisinopril',
            price: '900',
         },
         {
            id: 12,
            image: 'Sertraline.jpeg',
            title: 'Sertraline',
            price: '180',
         },
         {
            id: 13,
            image: 'Gabapentin.jpeg',
            title: 'Gabapentin',
            price: '110',
         },
         {
            id: 14,
            image: 'Diazepam.jpeg',
            title: 'Diazepam',
            price: '80',
         },
         {
            id: 15,
            image: 'Levothyroxine.jpeg',
            title: 'Levothyroxine',
            price: '180',
         },
         {
            id: 16,
            image: 'Warfarin.jpeg',
            title: 'Warfarin',
            price: '190',
         }

    
];

function fetchOrders() {
    var xhr = new XMLHttpRequest();
    xhr.open("GET", "orders.php", true); 
    xhr.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
    xhr.onreadystatechange = function () {
        if (xhr.readyState === XMLHttpRequest.DONE) {
            if (xhr.status === 200) {
                var orders = JSON.parse(xhr.responseText);
                displayOrders(orders);
            } else {
                alert("Error fetching orders: " + xhr.status);
            }
        }
    };
    xhr.send();
}


document.getElementById('searchBar').addEventListener('input', (e) => {
    const searchData = e.target.value.toLowerCase();
    const filteredData = products.filter((item) => {
        return (
            item.title && item.title.toLowerCase().includes(searchData)
        );
    });
    displayProducts(filteredData);
});

const displayProducts = (items) => {
    const root = document.getElementById('root');

    if (items.length === 0) {
        root.innerHTML = '<p class="no-products">No products found</p>';
    } else {
        root.innerHTML = items.map((item) => {
            const { image, title, price } = item;
            return (
                `<div class='box'>
                    <div class='img-box'>
                        <img class='images' src="${image}" alt="${title}">
                    </div> 
                    <div class='bottom'>
                        <p>${title}</p>
                        <h2>${price}.00</h2>
                        
                        <button id="orderbtn" onclick="orderProduct('${title}', ${price})">Order</button>
                    </div>
                </div>`
            );
        }).join('');
    }
};

const orderProduct = (title, price) => {
    alert(`Ordering product: ${title}, Price: ${price}`);
    fetch('orders.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            title: title,
            price: price,
        }),
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        
    })
    .then(data => {
        
        if (data.trim() !== '') {
            
            displayMessage(data);
        }

        
        fetchOrders();
    })
    .catch(error => {
        console.error('Error placing the order:', error);
    });
};

const displayOrders = (orders) => {
    function displayOrders(orders) {
        var orderListElement = document.getElementById("orderList");
        orderListElement.innerHTML = "";

        if (orders.length > 0) {
            var ul = document.createElement("ul");

            orders.forEach(function (order) {
                var li = document.createElement("li");
                li.innerHTML = `<strong>Title:</strong> ${order.title}, <strong>Price:</strong> ${order.price}`;
                ul.appendChild(li);
            });

            orderListElement.appendChild(ul);
        } else {
            orderListElement.textContent = "No orders available.";
        }
    }

    fetchOrders();
}