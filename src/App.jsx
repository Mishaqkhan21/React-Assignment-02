
import React from "react";
import "./App.css";

const products = [
  { id: 1, name: "iPhone 15", price: 180000 },
  { id: 2, name: "Samsung Galaxy S24", price: 165000 },
  { id: 3, name: "AirPods Pro", price: 65000 },
  { id: 4, name: "Apple Watch SE", price: 85000 },
  { id: 5, name: "Dell Laptop", price: 140000 },
  { id: 6, name: "HP Monitor", price: 35000 },
  { id: 7, name: "Asus Keyboard", price: 12000 },
  { id: 8, name: "Sony Headphones", price: 45000 },
  { id: 9, name: "Acer Laptop", price: 110000 },
  { id: 10, name: "Logitech Mouse", price: 8000 },
  { id: 11, name: "Apple iPad", price: 95000 },
  { id: 12, name: "Samsung Tablet", price: 55000 },
];

const average =
  products.reduce((total, item) => total + item.price, 0) /
  products.length;

function App() {
  const sortedLow = [...products].sort((a, b) => a.price - b.price);

  const filteredHigh = products
    .filter(item => item.price > 45000)
    .sort((a, b) => b.price - a.price);

  const increasedPrices = products.map(item => ({
    ...item,
    newPrice: item.price * 1.1,
  }));

  const startingWithA = products.filter(item =>
    item.name.toLowerCase().startsWith("a")
  );

  const topThree = [...products]
    .sort((a, b) => b.price - a.price)
    .slice(0, 3);

  const averageLabels = products.map(item => ({
    ...item,
    label: item.price >= average ? "Above Average" : "Below Average",
  }));

  const showProducts = (list, priceKey = "price") => (
    <ul>
      {list.map(item => (
        <li key={item.id}>
          {item.name} — Rs. {item[priceKey].toLocaleString("en-PK")}
          {item.label && ` (${item.label})`}
        </li>
      ))}
    </ul>
  );

  return (
    <div className="container">
      <h1>Product Assignment</h1>

      <h2>1. Products Sorted by Price (Low to High)</h2>
      {showProducts(sortedLow)}

      <h2>2. Products Above Rs. 45,000 (High to Low)</h2>
      {showProducts(filteredHigh)}

      <h2>3. Products After 10% Price Increase</h2>
      {showProducts(increasedPrices, "newPrice")}

      <h2>4. Products Starting with A</h2>
      {showProducts(startingWithA)}

      <h2>5. Top 3 Most Expensive Products</h2>
      {showProducts(topThree)}

      <h2>6. Products Above or Below Average</h2>
      <p>Average Price: Rs. {average.toLocaleString("en-PK", {
        maximumFractionDigits: 2
      })}</p>
      {showProducts(averageLabels)}
    </div>
  );
}

export default App;
