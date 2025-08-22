import React, { useEffect, useState } from 'react';
import './App.css'

const restaurantsData = [
  {
    id: 'r1',
    name: 'Pizza Palace',
    image: 'https://th.bing.com/th/id/R.79b92b3fb1cc912c055514d56dc652fe?rik=h9Y4%2fmtydlXSiQ&riu=http%3a%2f%2fgrotonpizzapalace.com%2fPP.logowTed.jpg&ehk=ytCED9N2RiEUBZq63g5zNK0d1C%2bu%2fBgn8GXREs5DKWU%3d&risl=&pid=ImgRaw&r=0'
  },
  {
    id: 'r2',
    name: 'Sushi Station',
    image: 'https://mir-s3-cdn-cf.behance.net/projects/404/52356b199248411.Y3JvcCwxMzc3LDEwNzcsNTQsOTU.png'
  }
];

const menusData = {
  r1: [
    {
      id: 'm1',
      name: 'Pepperoni Pizza',
      price: 10,
      image: 'https://www.howsweeteats.com/wp-content/uploads/2023/01/cast-iron-pepperoni-pizza-11.jpg'
    },
    {
      id: 'm2',
      name: 'Veggie Pizza',
      price: 9,
      image: 'https://tse4.mm.bing.net/th/id/OIP.VPjbc6rf9E66BOXGfg6ongHaLH?rs=1&pid=ImgDetMain&o=7&rm=3'
    }
  ],
  r2: [
    {
      id: 'm3',
      name: 'Salmon Sushi',
      price: 12,
      image: 'https://cdn.pixabay.com/photo/2020/07/26/12/58/sushi-5439480_1280.jpg'
    },
    {
      id: 'm4',
      name: 'Tuna Roll',
      price: 11,
      image: 'https://eatingsavor.com/wp-content/uploads/2024/12/Close-up-of-a-sliced-spicy-tuna-roll-showing-vibrant-tuna-filling-and-creamy-spicy-mayo-on-a-bamboo-mat.jpg'
    }
  ]
};


const fetchRestaurants = () => {
  return new Promise(resolve => setTimeout(() => resolve(restaurantsData), 500));
};

const fetchMenu = (restaurantId) => {
  return new Promise(resolve =>
    setTimeout(() => resolve(menusData[restaurantId] || []), 500)
  );
};

const statuses = ['Order Received', 'Preparing', 'Cooking', 'Ready for Pickup', 'Completed'];

const simulateOrderStatus = (orderId, callback) => {
  let step = 0;
  const interval = setInterval(() => {
    if (step >= statuses.length) {
      clearInterval(interval);
    } else {
      callback({ orderId, status: statuses[step] });
      step++;
    }
  }, 2000); 
};

let orderCounter = 1;

const App = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [menu, setMenu] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchRestaurants().then(setRestaurants);
  }, []);

  useEffect(() => {
    if (selectedRestaurant) {
      fetchMenu(selectedRestaurant.id).then(setMenu);
    }
  }, [selectedRestaurant]);

  const handleOrder = (item) => {
    const newOrder = {
      id: `order-${orderCounter++}`,
      item,
      restaurant: selectedRestaurant,
      status: 'Pending'
    };

    setOrders(prev => [...prev, newOrder]);

    simulateOrderStatus(newOrder.id, (update) => {
      setOrders(prev =>
        prev.map(o =>
          o.id === update.orderId ? { ...o, status: update.status } : o
        )
      );
    });
  };

  return (
    <div style={{ padding: 20, fontFamily: 'Arial, sans-serif', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center' }}>🍽️ Multi-Restaurant Live Order Tracker</h1>

      {!selectedRestaurant ? (
        <div>
          <h2>Select a Restaurant</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
            {restaurants.map(r => (
              <div key={r.id} style={{ border: '1px solid #ccc', padding: 10, borderRadius: 8, textAlign: 'center', width: 'calc(50% - 20px)' }}>
                <img src={r.image} alt={r.name} style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '6px' }} />
                <button onClick={() => setSelectedRestaurant(r)} style={{ marginTop: 10 }}>{r.name}</button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <h2>{selectedRestaurant.name} Menu</h2>
          <div>
            {menu.map(item => (
              <div key={item.id} style={{ display: 'flex', alignItems: 'center', marginBottom: 16, borderBottom: '1px solid #eee', paddingBottom: 10 }}>
                <img src={item.image} alt={item.name} style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 8, marginRight: 16 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 16, fontWeight: 'bold' }}>{item.name}</div>
                  <div style={{ color: '#555' }}>${item.price}</div>
                  <button onClick={() => handleOrder(item)} style={{ marginTop: 5 }}>Order</button>
                </div>
              </div>
            ))}
          </div>
          <button onClick={() => setSelectedRestaurant(null)} style={{ marginTop: 20 }}>← Back to Restaurants</button>
        </div>
      )}

      <hr style={{ margin: '40px 0' }} />

      <div>
        <h2> Live Order Status</h2>
        {orders.length === 0 ? (
          <p>No orders placed yet.</p>
        ) : (
          <ul>
            {orders.map(order => (
              <li key={order.id} style={{ marginBottom: 10 }}>
                <strong>{order.item.name}</strong> from <em>{order.restaurant.name}</em> – <span>{order.status}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default App;
