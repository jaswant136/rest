function Menu() {
  const foods = [
    {
      name: "Margherita Pizza",
      price: "₹299",
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591",
    },
    {
      name: "Chicken Burger",
      price: "₹199",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
    },
    {
      name: "Creamy Pasta",
      price: "₹249",
      image:
        "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9",
    },
    {
      name: "Grilled Steak",
      price: "₹499",
      image:
        "https://images.unsplash.com/photo-1544025162-d76694265947",
    },
    {
      name: "Fresh Salad",
      price: "₹149",
      image:
        "https://images.unsplash.com/photo-1546793665-c74683f339c1",
    },
    {
      name: "Chocolate Dessert",
      price: "₹179",
      image:
        "https://images.unsplash.com/photo-1551024506-0bccd828d307",
    },
  ];

  return (
    <section className="menu-section" id="menu">

      <div className="container">

        <div className="section-heading">
          <span>OUR MENU</span>
          <h2>Popular Dishes</h2>
        </div>

        <div className="menu-grid">

          {foods.map((food, index) => (
            <div className="food-card" key={index}>

              <img
                src={food.image}
                alt={food.name}
              />

              <div className="food-content">

                <h3>{food.name}</h3>

                <p>
                  Freshly prepared with premium
                  ingredients and authentic flavors.
                </p>

                <div className="food-bottom">

                  <span>{food.price}</span>

                  <button>
                    Order Now
                  </button>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Menu;