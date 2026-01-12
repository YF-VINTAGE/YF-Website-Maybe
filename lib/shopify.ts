
/**
 * Shopify Storefront API Configuration
 * 
 * When deploying to Oxygen, set these variables in the Shopify Admin:
 * SHOPIFY_STORE_DOMAIN (e.g., your-brand.myshopify.com)
 * SHOPIFY_STOREFRONT_ACCESS_TOKEN (Your public token)
 */

// Use a safe accessor for environment variables that works in both 
// browser (Vite) and Worker (Oxygen) environments.
const getEnv = (key: string, fallback: string) => {
  if (typeof process !== 'undefined' && process.env && process.env[key]) {
    return process.env[key];
  }
  // @ts-ignore
  if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env[key]) {
    // @ts-ignore
    return import.meta.env[key];
  }
  return fallback;
};

const SHOPIFY_DOMAIN = getEnv('SHOPIFY_STORE_DOMAIN', 'your-store-name.myshopify.com');
const STOREFRONT_ACCESS_TOKEN = getEnv('SHOPIFY_STOREFRONT_ACCESS_TOKEN', 'your-access-token');
const API_VERSION = '2024-01';

export const MOCK_PRODUCTS = [
  {
    id: 'gid://shopify/Product/1',
    title: 'Vintage 90s Liquid Blue Skull Tee',
    brand: 'LIQUID BLUE',
    price: '145.00',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop'],
    category: 'Mens',
    description: 'Authentic 1994 Liquid Blue Greatful Dead Tie Dye. Single stitch, made in USA. Perfect fade.',
    availableSizes: ['L', 'XL']
  },
  {
    id: 'gid://shopify/Product/2',
    title: 'Carhartt J01 Detroit Jacket - Moss',
    brand: 'CARHARTT',
    price: '280.00',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop'],
    category: 'Mens',
    description: 'Vintage J01 Moss Green Detroit Jacket. Beautifully distressed with authentic wear marks. Blanket lined.',
    availableSizes: ['M', 'L']
  },
  {
    id: 'gid://shopify/Product/3',
    title: 'Nike Center Swoosh Hoodie - Navy',
    brand: 'NIKE',
    price: '120.00',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000&auto=format&fit=crop'],
    category: 'Mens',
    description: 'Rare 90s Nike center swoosh hoodie. Heavyweight cotton, boxy fit. Clean condition.',
    availableSizes: ['S', 'M', 'L']
  },
  {
    id: 'gid://shopify/Product/4',
    title: 'Vintage Harley Davidson 3D Emblem Tee',
    brand: 'HARLEY DAVIDSON',
    price: '195.00',
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1000&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1000&auto=format&fit=crop'],
    category: 'Mens',
    description: '1991 Harley Davidson 3D Emblem Tee. Single stitch, made in USA. Cracked graphic aesthetic.',
    availableSizes: ['XL']
  }
];

export async function shopifyFetch({ query, variables = {} }: { query: string; variables?: any }) {
  // If the domain is still the default placeholder, return null to trigger mock data fallback
  if (SHOPIFY_DOMAIN.includes('your-store-name')) {
    return null;
  }

  const endpoint = `https://${SHOPIFY_DOMAIN}/api/${API_VERSION}/graphql.json`;
  
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': STOREFRONT_ACCESS_TOKEN,
      },
      body: JSON.stringify({ query, variables }),
    });

    if (!response.ok) {
      console.error(`Shopify API error: ${response.statusText}`);
      return null;
    }

    const json = await response.json();
    if (json.errors) {
      console.error('GraphQL Errors:', json.errors);
      return null;
    }

    return json.data;
  } catch (error) {
    console.error('Network error fetching from Shopify.', error);
    return null;
  }
}

export const GET_PRODUCTS_QUERY = `
  query getProducts($first: Int!) {
    products(first: $first) {
      edges {
        node {
          id
          title
          handle
          description
          vendor
          productType
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
          images(first: 5) {
            edges {
              node {
                url
                altText
              }
            }
          }
          variants(first: 10) {
            edges {
              node {
                id
                title
                availableForSale
              }
            }
          }
        }
      }
    }
  }
`;

export const CREATE_CHECKOUT_MUTATION = `
  mutation checkoutCreate($input: CheckoutCreateInput!) {
    checkoutCreate(input: $input) {
      checkout {
        id
        webUrl
      }
      checkoutUserErrors {
        code
        field
        message
      }
    }
  }
`;
