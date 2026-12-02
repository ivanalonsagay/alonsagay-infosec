import { useState, useEffect } from 'react';

const pad = (n) => String(n).padStart(2, '0');

export default function Showcase({ onAdd }) {
  const [laptops, setLaptops] = useState([]);
  const [index, setIndex] = useState(0);

  // Ask the server for the laptops one time, when the page opens
  useEffect(() => {
    fetch('/api/laptops')
      .then((res) => res.json())
      .then((data) => setLaptops(data))
      .catch((err) => console.error(err));
  }, []);

  if (laptops.length === 0) {
    return <main className="showcase"><p>Loading laptops...</p></main>;
  }

  const item = laptops[index];
  const total = laptops.length;
  const prev = () => setIndex((index - 1 + total) % total);
  const next = () => setIndex((index + 1) % total);

  return (
    <main className="showcase">
      <div className="side-count">
        <span>{pad(index + 1)}</span>
        <i></i>
        <span>{pad(total)}</span>
      </div>

      <img className="hero-img" src={item.image} alt={item.name} />

      <aside className="info">
        <p className="count"><b>{pad(index + 1)}</b> / {pad(total)}</p>
        <h1>{item.name}</h1>
        <p className="desc">{item.description}</p>

        <dl className="specs">
          <dt>PROCESSOR</dt><dd>{item.cpu}</dd>
          <dt>MEMORY</dt><dd>{item.ram}</dd>
          <dt>STORAGE</dt><dd>{item.storage}</dd>
          <dt>CONDITION</dt><dd>{item.condition}</dd>
        </dl>

        <button className="add" onClick={onAdd}>
          <span>ADD TO BAG</span>
          <span>₱ {item.price.toLocaleString()}</span>
        </button>

        <a className="details" href="#">VIEW DETAILS ↗</a>

        <div className="arrows">
          <button onClick={prev}>←</button>
          <span>{pad(index + 1)} / {pad(total)}</span>
          <button onClick={next}>→</button>
        </div>
      </aside>
    </main>
  );
}