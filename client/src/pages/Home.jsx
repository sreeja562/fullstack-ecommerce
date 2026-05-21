import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';

function Home() {

  const products = [
    {
      id: 1,
      name: 'Gaming Laptop',
      description: 'High performance laptop',
      price: 1500,
      image:
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853'
    },
    {
      id: 2,
      name: 'Wireless Headphones',
      description: 'Noise cancelling headphones',
      price: 250,
      image:
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e'
    },
    {
      id: 3,
      name: 'Smartphone',
      description: 'Latest flagship phone',
      price: 999,
      image:
        'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9'
    }
  ];

  return (
    <div>
      <Navbar />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;