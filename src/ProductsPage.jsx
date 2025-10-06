// import React, { useState } from 'react';
// import { Box, Button, Flex, Grid, Heading, Image, Input, Select, Text, VStack, Badge, Slider, SliderTrack, SliderThumb, SliderFilledTrack, Icon, HStack } from '@chakra-ui/react';
// import { FaShoppingCart, FaStar } from 'react-icons/fa';

// const initialProducts = [
//   { id: 1, name: 'Wireless Headphones', price: 149.99, category: 'electronics', stock: 10, rating: 4.5 },
//   { id: 2, name: 'Smart Watch', price: 199.99, category: 'electronics', stock: 5, rating: 4.2 },
//   { id: 3, name: 'Leather Jacket', price: 299.99, category: 'fashion', stock: 8, rating: 4.8 },
//   { id: 4, name: 'Running Shoes', price: 129.99, category: 'fashion', stock: 12, rating: 4.6 },
//   { id: 5, name: 'Coffee Maker', price: 89.99, category: 'home', stock: 7, rating: 4.1 },
//   { id: 6, name: 'Bluetooth Speaker', price: 79.99, category: 'electronics', stock: 15, rating: 4.3 },
//   { id: 7, name: 'Laptop Stand', price: 49.99, category: 'electronics', stock: 20, rating: 4.5 },
//   { id: 8, name: 'Gaming Mouse', price: 59.99, category: 'electronics', stock: 18, rating: 4.7 },
//   { id: 9, name: 'Desk Lamp', price: 39.99, category: 'home', stock: 25, rating: 4.4 },
//   { id: 10, name: 'Backpack', price: 79.99, category: 'fashion', stock: 10, rating: 4.6 },
//   { id: 11, name: 'Smartphone Case', price: 19.99, category: 'electronics', stock: 30, rating: 4.2 },
//   { id: 12, name: 'Wireless Keyboard', price: 99.99, category: 'electronics', stock: 10, rating: 4.5 },
//   { id: 13, name: 'Sunglasses', price: 129.99, category: 'fashion', stock: 14, rating: 4.3 },
//   { id: 14, name: 'Air Purifier', price: 199.99, category: 'home', stock: 5, rating: 4.6 },
//   { id: 15, name: 'Digital Camera', price: 499.99, category: 'electronics', stock: 3, rating: 4.8 },
// ];

// const StarRating = ({ rating }) => {
//   const fullStars = Math.floor(rating);
//   const hasHalfStar = rating % 1 >= 0.5;
//   return (
//     <HStack spacing={1}>
//       {[...Array(5)].map((_, index) => (
//         <Icon key={index} as={FaStar} color={index < fullStars || (index === fullStars && hasHalfStar) ? 'yellow.400' : 'gray.300'} />
//       ))}
//       <Text fontSize="sm">({rating.toFixed(1)})</Text>
//     </HStack>
//   );
// };

// function ProductsPage() {
//   const [cart, setCart] = useState([]);
//   const [selectedCategory, setSelectedCategory] = useState('all');
//   const [priceRange, setPriceRange] = useState(1000);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [products, setProducts] = useState(initialProducts);

//   const addToCart = (product) => {
//     if (product.stock > 0) {
//       setCart([...cart, product]);
//       setProducts(
//         products.map(p => p.id === product.id ? { ...p, stock: p.stock - 1 } : p)
//       );
//     }
//   };

//   const filteredProducts = products.filter(product => (
//     (selectedCategory === 'all' || product.category === selectedCategory) &&
//     product.price <= priceRange &&
//     product.name.toLowerCase().includes(searchTerm.toLowerCase())
//   ));

//   return (
//     <Box maxW="1200px" mx="auto" p={5}>
//       <Heading mb={5} textAlign="center">TechShop</Heading>
//       <Flex wrap="wrap" gap={5} mb={5}>
//         <Input placeholder="Search products..." onChange={(e) => setSearchTerm(e.target.value)} />
//         <Select onChange={(e) => setSelectedCategory(e.target.value)}>
//           <option value="all">All Categories</option>
//           <option value="electronics">Electronics</option>
//           <option value="fashion">Fashion</option>
//           <option value="home">Home</option>
//         </Select>
//         <Box>
//           <Text>Price Range: ${priceRange}</Text>
//           <Slider min={0} max={1000} value={priceRange} onChange={(val) => setPriceRange(val)}>
//             <SliderTrack>
//               <SliderFilledTrack />
//             </SliderTrack>
//             <SliderThumb />
//           </Slider>
//         </Box>
//         <Flex alignItems="center" gap={2}>
//           <FaShoppingCart />
//           <Text>{cart.length}</Text>
//         </Flex>
//       </Flex>
//       <Grid templateColumns="repeat(auto-fill, minmax(250px, 1fr))" gap={6}>
//         {filteredProducts.map(product => (
//           <Box key={product.id} borderWidth="1px" borderRadius="lg" overflow="hidden" p={4} boxShadow="sm">
//             <Image src={`https://picsum.photos/200/150?random=${product.id}`} alt={product.name} />
//             <Badge colorScheme={product.stock > 0 ? "green" : "red"}>{product.stock} left</Badge>
//             <VStack align="start" spacing={2} mt={3}>
//               <Text fontWeight="bold">{product.name}</Text>
//               <Text fontSize="sm" color="gray.500">{product.category}</Text>
//               <StarRating rating={product.rating} />
//               <Text fontSize="lg" color="red.500" fontWeight="bold">${product.price.toFixed(2)}</Text>
//               <Flex gap={2}>
//                 <Button colorScheme="blue" isDisabled={product.stock === 0} onClick={() => addToCart(product)}>
//                   {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
//                 </Button>
//                 <Button colorScheme="green">Buy Now</Button>
//               </Flex>
//             </VStack>
//           </Box>
//         ))}
//       </Grid>
//     </Box>
//   );
// }

// export default ProductsPage;



// import React, { useState } from 'react';
// import { Box, Button, Flex, Grid, Heading, Image, Input, Select, Text, VStack, Badge, Slider, SliderTrack, SliderThumb, Icon, HStack } from '@chakra-ui/react';
// import { FaShoppingCart, FaStar } from 'react-icons/fa';

// const initialProducts = [
//   { id: 1, name: 'Wireless Headphones', price: 149.99, category: 'electronics', stock: 10, rating: 4.5 },
//   { id: 2, name: 'Smart Watch', price: 199.99, category: 'electronics', stock: 5, rating: 4.2 },
//   { id: 3, name: 'Leather Jacket', price: 299.99, category: 'fashion', stock: 8, rating: 4.8 },
//   { id: 4, name: 'Running Shoes', price: 129.99, category: 'fashion', stock: 12, rating: 4.6 },
//   { id: 5, name: 'Coffee Maker', price: 89.99, category: 'home', stock: 7, rating: 4.1 },
//   { id: 6, name: 'Bluetooth Speaker', price: 79.99, category: 'electronics', stock: 15, rating: 4.3 },
//   { id: 7, name: 'Laptop Stand', price: 49.99, category: 'electronics', stock: 20, rating: 4.5 },
//   { id: 8, name: 'Gaming Mouse', price: 59.99, category: 'electronics', stock: 18, rating: 4.7 },
//   { id: 9, name: 'Desk Lamp', price: 39.99, category: 'home', stock: 25, rating: 4.4 },
//   { id: 10, name: 'Backpack', price: 79.99, category: 'fashion', stock: 10, rating: 4.6 },
//   { id: 11, name: 'Smartphone Case', price: 19.99, category: 'electronics', stock: 30, rating: 4.2 },
//   { id: 12, name: 'Wireless Keyboard', price: 99.99, category: 'electronics', stock: 10, rating: 4.5 },
//   { id: 13, name: 'Sunglasses', price: 129.99, category: 'fashion', stock: 14, rating: 4.3 },
//   { id: 14, name: 'Air Purifier', price: 199.99, category: 'home', stock: 5, rating: 4.6 },
//   { id: 15, name: 'Digital Camera', price: 499.99, category: 'electronics', stock: 3, rating: 4.8 },
// ];

// const StarRating = ({ rating }) => {
//   const fullStars = Math.floor(rating);
//   const hasHalfStar = rating % 1 >= 0.5;
//   return (
//     <HStack spacing={1}>
//       {[...Array(5)].map((_, index) => (
//         <Icon key={index} as={FaStar} color={index < fullStars || (index === fullStars && hasHalfStar) ? 'yellow.400' : 'gray.300'} />
//       ))}
//       <Text fontSize="sm">({rating.toFixed(1)})</Text>
//     </HStack>
//   );
// };

// function ProductsPage() {
//   const [cart, setCart] = useState([]);
//   const [selectedCategory, setSelectedCategory] = useState('all');
//   const [priceRange, setPriceRange] = useState(1000);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [products, setProducts] = useState(initialProducts);

//   const addToCart = (product) => {
//     if (product.stock > 0) {
//       setCart([...cart, product]);
//       setProducts(
//         products.map(p => p.id === product.id ? { ...p, stock: p.stock - 1 } : p)
//       );
//     }
//   };

//   const filteredProducts = products.filter(product => (
//     (selectedCategory === 'all' || product.category === selectedCategory) &&
//     product.price <= priceRange &&
//     product.name.toLowerCase().includes(searchTerm.toLowerCase())
//   ));

//   return (
//     <Box maxW="1200px" mx="auto" p={5}>
//       <Heading mb={5} textAlign="center">TechShop</Heading>
//       <Flex wrap="wrap" gap={5} mb={5}>
//         <Input placeholder="Search products..." onChange={(e) => setSearchTerm(e.target.value)} />
//         <Select onChange={(e) => setSelectedCategory(e.target.value)}>
//           <option value="all">All Categories</option>
//           <option value="electronics">Electronics</option>
//           <option value="fashion">Fashion</option>
//           <option value="home">Home</option>
//         </Select>
//         <Box>
//           <Text>Price Range: ${priceRange}</Text>
//           <Slider min={0} max={1000} value={priceRange} onChange={(val) => setPriceRange(val)}>
//             <SliderTrack>
//               <SliderFilledTrack />
//             </SliderTrack>
//             <SliderThumb />
//           </Slider>
//         </Box>
//         <Flex alignItems="center" gap={2}>
//           <FaShoppingCart />
//           <Text>{cart.length}</Text>
//         </Flex>
//       </Flex>
//       <Grid templateColumns="repeat(auto-fill, minmax(250px, 1fr))" gap={6}>
//         {filteredProducts.map(product => (
//           <Box key={product.id} borderWidth="1px" borderRadius="lg" overflow="hidden" p={4} boxShadow="sm">
//             <Image src={`https://picsum.photos/200/150?random=${product.id}`} alt={product.name} />
//             <Badge colorScheme={product.stock > 0 ? "green" : "red"}>{product.stock} left</Badge>
//             <VStack align="start" spacing={2} mt={3}>
//               <Text fontWeight="bold">{product.name}</Text>
//               <Text fontSize="sm" color="gray.500">{product.category}</Text>
//               <StarRating rating={product.rating} />
//               <Text fontSize="lg" color="red.500" fontWeight="bold">${product.price.toFixed(2)}</Text>
//               <Flex gap={2}>
//                 <Button colorScheme="blue" isDisabled={product.stock === 0} onClick={() => addToCart(product)}>
//                   {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
//                 </Button>
//                 <Button colorScheme="green">Buy Now</Button>
//               </Flex>
//             </VStack>
//           </Box>
//         ))}
//       </Grid>
//     </Box>
//   );
// }

// export default ProductsPage;






import React, { useState } from 'react';
import { 
  Box, Button, Flex, Grid, Heading, Image, Input, Select, Text, VStack, 
  Badge, Slider, SliderTrack, SliderThumb, Icon, HStack 
} from '@chakra-ui/react';
import { FaShoppingCart, FaStar } from 'react-icons/fa';

const initialProducts = [
  { id: 1, name: 'Wireless Headphones', price: 149.99, category: 'electronics', stock: 10, rating: 4.5 },
  { id: 2, name: 'Smart Watch', price: 199.99, category: 'electronics', stock: 5, rating: 4.2 },
  { id: 3, name: 'Leather Jacket', price: 299.99, category: 'fashion', stock: 8, rating: 4.8 },
  { id: 4, name: 'Running Shoes', price: 129.99, category: 'fashion', stock: 12, rating: 4.6 },
  { id: 5, name: 'Coffee Maker', price: 89.99, category: 'home', stock: 7, rating: 4.1 },
  { id: 6, name: 'Bluetooth Speaker', price: 79.99, category: 'electronics', stock: 15, rating: 4.3 },
  { id: 7, name: 'Laptop Stand', price: 49.99, category: 'electronics', stock: 20, rating: 4.5 },
  { id: 8, name: 'Gaming Mouse', price: 59.99, category: 'electronics', stock: 18, rating: 4.7 },
  { id: 9, name: 'Desk Lamp', price: 39.99, category: 'home', stock: 25, rating: 4.4 },
  { id: 10, name: 'Backpack', price: 79.99, category: 'fashion', stock: 10, rating: 4.6 },
  { id: 11, name: 'Smartphone Case', price: 19.99, category: 'electronics', stock: 30, rating: 4.2 },
  { id: 12, name: 'Wireless Keyboard', price: 99.99, category: 'electronics', stock: 10, rating: 4.5 },
  { id: 13, name: 'Sunglasses', price: 129.99, category: 'fashion', stock: 14, rating: 4.3 },
  { id: 14, name: 'Air Purifier', price: 199.99, category: 'home', stock: 5, rating: 4.6 },
  { id: 15, name: 'Digital Camera', price: 499.99, category: 'electronics', stock: 3, rating: 4.8 },
];

const StarRating = ({ rating }) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  return (
    <HStack spacing={1}>
      {[...Array(5)].map((_, index) => (
        <Icon key={index} as={FaStar} color={index < fullStars || (index === fullStars && hasHalfStar) ? 'yellow.400' : 'gray.300'} />
      ))}
      <Text fontSize="sm">({rating.toFixed(1)})</Text>
    </HStack>
  );
};

function ProductsPage() {
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState(1000);
  const [searchTerm, setSearchTerm] = useState('');
  const [products, setProducts] = useState(initialProducts);

  const addToCart = (product) => {
    if (product.stock > 0) {
      setCart([...cart, product]);
      setProducts(
        products.map(p => p.id === product.id ? { ...p, stock: p.stock - 1 } : p)
      );
    }
  };

  const filteredProducts = products.filter(product => (
    (selectedCategory === 'all' || product.category === selectedCategory) &&
    product.price <= priceRange &&
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  ));

  return (
    <Box maxW="1200px" mx="auto" p={5}>
      <Heading mb={5} textAlign="center">TechShop</Heading>
      <Flex wrap="wrap" gap={5} mb={5}>
        <Input placeholder="Search products..." onChange={(e) => setSearchTerm(e.target.value)} />
        <Select onChange={(e) => setSelectedCategory(e.target.value)}>
          <option value="all">All Categories</option>
          <option value="electronics">Electronics</option>
          <option value="fashion">Fashion</option>
          <option value="home">Home</option>
        </Select>
        <Box>
          <Text>Price Range: ${priceRange}</Text>
          <Slider min={0} max={1000} value={priceRange} onChange={(val) => setPriceRange(val)}>
            <SliderTrack />
            <SliderThumb />
          </Slider>
        </Box>
        <Flex alignItems="center" gap={2}>
          <FaShoppingCart />
          <Text>{cart.length}</Text>
        </Flex>
      </Flex>
      <Grid templateColumns="repeat(auto-fill, minmax(250px, 1fr))" gap={6}>
        {filteredProducts.map(product => (
          <Box key={product.id} borderWidth="1px" borderRadius="lg" overflow="hidden" p={4} boxShadow="sm">
            <Image src={`https://picsum.photos/200/150?random=${product.id}`} alt={product.name} />
            <Badge colorScheme={product.stock > 0 ? "green" : "red"}>{product.stock} left</Badge>
            <VStack align="start" spacing={2} mt={3}>
              <Text fontWeight="bold">{product.name}</Text>
              <Text fontSize="sm" color="gray.500">{product.category}</Text>
              <StarRating rating={product.rating} />
              <Text fontSize="lg" color="red.500" fontWeight="bold">${product.price.toFixed(2)}</Text>
              <Flex gap={2}>
                <Button colorScheme="blue" isDisabled={product.stock === 0} onClick={() => addToCart(product)}>
                  {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                </Button>
                <Button colorScheme="green">Buy Now</Button>
              </Flex>
            </VStack>
          </Box>
        ))}
      </Grid>
    </Box>
  );
}

export default ProductsPage;
