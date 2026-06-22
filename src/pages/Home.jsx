import { useEffect, useMemo, useState } from 'react'
import { useDispatch } from 'react-redux'
import { addItem } from '../features/cart/CartSlice.js'
import { addWishlist } from '../features/wishlist/WishlistSlice.js'
import { fetchProducts } from '../services/productApi.js'
import Navbar from '../components/Navbar.jsx'
import ProductCard from '../components/ProductCard.jsx'
import SearchBar from '../components/SearchBar.jsx'
import CategoryFilter from '../components/CategoryFilter.jsx'
import PriceFilter from '../components/PriceFilter.jsx'
import Loading from '../components/Loading.jsx'
import EmptyState from '../components/EmptyState.jsx'
import Footer from '../components/Footer.jsx'

export default function Home() {
  const dispatch = useDispatch()
  const [products, setProducts] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All Products')
  const [selectedPriceRange, setSelectedPriceRange] = useState('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await fetchProducts()
        setProducts(data)
      } catch (fetchError) {
        setError(fetchError.message)
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = [product.title, product.category, product.description]
        .join(' ')
        .toLowerCase()
        .includes(searchQuery.toLowerCase())

      const matchesCategory =
        selectedCategory === 'All Products' || product.category === selectedCategory

      const price = product.price
      const matchesPrice =
        selectedPriceRange === 'all' ||
        (selectedPriceRange === '0-100' && price <= 100) ||
        (selectedPriceRange === '100-500' && price > 100 && price <= 500) ||
        (selectedPriceRange === '500-1000' && price > 500 && price <= 1000)

      return matchesSearch && matchesCategory && matchesPrice
    })
  }, [products, searchQuery, selectedCategory, selectedPriceRange])

  const handleAddToCart = (product) => {
    dispatch(addItem(product))
  }

  const handleAddToWishlist = (product) => {
    dispatch(addWishlist(product))
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <section className="rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-950 px-6 py-12 text-white shadow-soft">
          <h1 className="text-4xl font-semibold sm:text-5xl">NexCart</h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-300">
            Discover a curated marketplace of trending products, build your cart and save favorites for later.
          </p>
        </section>

        <section className="mt-10 grid gap-6 xl:grid-cols-[1.5fr_0.9fr]">
          <div className="space-y-6">
            <SearchBar query={searchQuery} onChange={setSearchQuery} />
            <div className="grid gap-6 sm:grid-cols-2">
              <CategoryFilter category={selectedCategory} onSelect={setSelectedCategory} />
              <PriceFilter range={selectedPriceRange} onSelect={setSelectedPriceRange} />
            </div>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Filter summary</p>
            <div className="mt-5 space-y-3 text-slate-700">
              <p>
                <span className="font-semibold">Category: </span>
                {selectedCategory}
              </p>
              <p>
                <span className="font-semibold">Price range: </span>
                {selectedPriceRange === 'all' ? 'All prices' : selectedPriceRange.replace('-', ' - ')}
              </p>
              <p>
                <span className="font-semibold">Products shown: </span>
                {filteredProducts.length}
              </p>
            </div>
          </div>
        </section>

        <section className="mt-10">
          {loading ? (
            <Loading />
          ) : error ? (
            <EmptyState title="Unable to load products" message={error} />
          ) : filteredProducts.length === 0 ? (
            <EmptyState title="No products found" message="Try adjusting your filters or search terms." />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                  onAddToWishlist={handleAddToWishlist}
                />
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  )
}
