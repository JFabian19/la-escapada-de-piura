import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Search, 
  ShoppingBag, 
  Phone, 
  MapPin, 
  Plus, 
  Minus, 
  Compass, 
  UtensilsCrossed, 
  ChevronRight,
  Check,
  Send,
  X,
  Sparkles
} from 'lucide-react'

// Brand data provided by user
const RESTAURANT_INFO = {
  nombre: "La Escapada de Piura",
  descripcion: "Cevichería Mixta - Pescados y Mariscos",
  telefonos: ["984 070 743", "923 650 409"],
  whatsapp: "51984070743",
  direccion: "Av. Las Gaviotas Mz. 12 Lt.22 Urb. El Club - Huachipa",
  redes_sociales: {
    facebook: "#",
    instagram: "#",
    tiktok: "#",
    maps: "#"
  },
  notas_contacto: "Pedidos al WhatsApp. Visítanos en nuestras redes sociales."
}

const MENU_DATA = [
  {
    categoria: "CARTA MARINA",
    items: [
      { id: 1, nombre: "Ceviche de pescado", descripcion: "Fresco filete de pescado cortado en cubos, marinado en zumo de limón de Chulucanas, cebolla roja, ají limo y cilantro.", precio: 30, popular: true },
      { id: 2, nombre: "Ceviche mixto", descripcion: "Pescado fresco combinado con mixtura de mariscos (calamar, pulpo, camarón), marinado al limón.", precio: 35, popular: true },
      { id: 3, nombre: "Leche de tigre", descripcion: "Concentrado de ceviche puro, picantito y refrescante, servido con chicharrón de pota y canchita.", precio: 25 },
      { id: 4, nombre: "Arroz con mariscos", descripcion: "Arroz criollo sazonado con ají amarillo y coral, cargado de sabrosos mariscos y salsa madre.", precio: 30, popular: true },
      { id: 5, nombre: "Chaufa de mariscos", descripcion: "Fusión oriental-peruana de arroz salteado al wok con mariscos, cebolla china y salsa de soya.", precio: 30 },
      { id: 6, nombre: "Chaufa de pescado", descripcion: "Arroz salteado al wok con trozos crujientes de pescado frito, cebollita china y tortilla de huevo.", precio: 30 },
      { id: 7, nombre: "Causa acevichada", descripcion: "Suave masa de papa amarilla con ají amarillo, rellena de palta y coronada con ceviche de pescado fresco.", precio: 30, popular: true },
      { id: 8, nombre: "Causa en salsa de mariscos", descripcion: "Causa de papa rellena coronada con una cremosa salsa de mariscos caliente.", precio: 35 },
      { id: 9, nombre: "Sudado de pescado", descripcion: "Preparado con pescado fresco (a elegir chita, lenguado, cabrilla o corvina) cocido lentamente al vapor de chicha de jora, tomate y cebolla.", precio: 35 },
      { id: 10, fontName: "Montserrat", nombre: "Parihuela de pescado", descripcion: "Poderosa y reconfortante sopa concentrada de mariscos y pescado fresco (chita, lenguado, cabrilla y corvina).", precio: 35 },
      { id: 11, nombre: "Pescado frito de plato", descripcion: "Pescado entero dorado y crujiente (chita, lenguado, cabrilla y corvina), servido con yucas y sarsa criolla.", precio: 35 },
      { id: 12, nombre: "Chicharron de pescado", descripcion: "Trozos crujientes de pescado frito en tempura sazonado, acompañados de yucas doradas y sarsa criolla.", precio: 30 },
      { id: 13, nombre: "Chicharron mixto", descripcion: "Crocantes trozos de pescado y mixtura de mariscos fritos al estilo norteño con sarsa criolla.", precio: 35, popular: true },
      { id: 14, nombre: "Chicharron de POTA", descripcion: "Tiritas de pota rebozadas súper crujientes, el acompañamiento perfecto para tu ceviche.", precio: 20 },
      { id: 15, nombre: "Duos", descripcion: "Elige tu combinación favorita: ceviche - chicharron - chaufa - arroz c/ marisco.", precio: 30, popular: true },
      { id: 16, nombre: "Trios", descripcion: "La combinación perfecta de tres sabores norteños: ceviche - chicharron - chaufa - arroz c/ marisco.", precio: 38, popular: true }
    ]
  }
]

interface CartItem {
  id: string | number
  nombre: string
  precio: number
  quantity: number
  customization?: {
    picante: string
    acompanamiento: string
  }
}

export default function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [cart, setCart] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [showOrderSuccess, setShowOrderSuccess] = useState(false)
  


  // Filtered menu items based on search
  const filteredMenu = useMemo(() => {
    return MENU_DATA.map(category => {
      const items = category.items.filter(item => 
        item.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.descripcion.toLowerCase().includes(searchTerm.toLowerCase())
      )
      return { ...category, items }
    }).filter(category => category.items.length > 0)
  }, [searchTerm])

  // Cart operations
  const addToCart = (item: { id: string | number; nombre: string; precio: number }, customization?: { picante: string; acompanamiento: string }) => {
    setCart(prevCart => {
      // Create a unique key for custom items
      const itemId = customization 
        ? `${item.id}-${customization.picante}-${customization.acompanamiento}`
        : item.id

      const existingIndex = prevCart.findIndex(cartItem => cartItem.id === itemId)

      if (existingIndex > -1) {
        const newCart = [...prevCart]
        newCart[existingIndex].quantity += 1
        return newCart
      } else {
        return [...prevCart, { 
          id: itemId, 
          nombre: item.nombre, 
          precio: item.precio, 
          quantity: 1,
          customization 
        }]
      }
    })
  }

  const removeFromCart = (itemId: string | number) => {
    setCart(prevCart => {
      const existing = prevCart.find(item => item.id === itemId)
      if (existing && existing.quantity > 1) {
        return prevCart.map(item => 
          item.id === itemId ? { ...item, quantity: item.quantity - 1 } : item
        )
      }
      return prevCart.filter(item => item.id !== itemId)
    })
  }

  const clearCart = () => setCart([])

  const cartTotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + (item.precio * item.quantity), 0)
  }, [cart])

  const totalItemsCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0)
  }, [cart])

  // Build WhatsApp Order Link
  const handleSendWhatsApp = () => {
    if (cart.length === 0) return

    let message = `*¡Hola La Escapada de Piura! Me gustaría realizar un pedido:*\n\n`
    
    cart.forEach(item => {
      message += `• *${item.quantity}x* ${item.nombre}\n`
      if (item.customization) {
        message += `   _- Picante: ${item.customization.picante}_\n`
        message += `   _- Acompaña: ${item.customization.acompanamiento}_\n`
      }
      message += `   _S/ ${(item.precio * item.quantity).toFixed(2)}_\n\n`
    })

    message += `*Total a Pagar: S/ ${cartTotal.toFixed(2)}*\n\n`
    message += `📍 *Dirección de entrega / Notas:* A coordinar por aquí.\n`
    message += `📱 _Pedido realizado desde la Carta Digital_`

    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${RESTAURANT_INFO.whatsapp}?text=${encodedMessage}`
    
    window.open(whatsappUrl, '_blank')
    setShowOrderSuccess(true)
    setTimeout(() => {
      setShowOrderSuccess(false)
      clearCart()
      setIsCartOpen(false)
    }, 3000)
  }



  return (
    <div className="min-h-screen pb-20 selection:bg-brand-secondary selection:text-white relative overflow-x-hidden">
      
      {/* Decorative Ocean Elements */}
      <div className="absolute top-0 left-0 right-0 h-48 opacity-10 pointer-events-none overflow-hidden">
        <svg viewBox="0 0 1440 320" className="w-full h-full object-cover">
          <path fill="#0284C7" fillOpacity="1" d="M0,192L48,197.3C96,203,192,213,288,192C384,171,480,117,576,106.7C672,96,768,128,864,149.3C960,171,1056,181,1152,170.7C1248,160,1344,128,1392,112L1440,96L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
        </svg>
      </div>

      {/* Floating Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-brand-primary/10 shadow-sm transition-all duration-300">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-brand-primary flex items-center justify-center text-white shadow-md shadow-brand-primary/20">
              <span className="font-display font-extrabold text-lg">EP</span>
            </div>
            <div>
              <h1 className="font-display font-extrabold text-base md:text-xl text-text-title tracking-tight leading-none">
                {RESTAURANT_INFO.nombre}
              </h1>
              <p className="text-xs text-text-subtitle font-medium mt-0.5">
                {RESTAURANT_INFO.descripcion}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Quick action buttons */}
            <a 
              href={`tel:${RESTAURANT_INFO.telefonos[0]}`}
              className="p-2.5 rounded-full bg-brand-primary/10 hover:bg-brand-primary/20 text-brand-primary transition-all duration-200"
              title="Llamar"
            >
              <Phone className="w-4 h-4" />
            </a>
            
            {/* Cart trigger button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary text-white hover:bg-brand-secondary transition-all duration-300 shadow-md shadow-brand-primary/20 active:scale-95"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="font-bold text-sm hidden sm:inline">Tu Pedido</span>
              {totalItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-brand-highlight text-white text-xs font-bold flex items-center justify-center animate-pulse">
                  {totalItemsCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto px-4 mt-6">
        
        {/* Banner / Hero Section */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-primary to-brand-secondary text-white p-6 md:p-10 shadow-xl mb-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/10 to-transparent pointer-events-none"></div>
          
          <div className="space-y-4 max-w-xl text-center md:text-left z-10">
            <span className="bg-white/20 text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-white/10">
              ¡Bienvenidos al Sabor de Piura en Lima!
            </span>
            <h2 className="font-display font-extrabold text-3xl md:text-5xl tracking-tight leading-tight">
              Marisco Fresco & Sazón Incomparable
            </h2>
            <p className="text-white/80 font-medium text-sm md:text-base">
              Disfruta los mejores platos del norte peruano directo a tu hogar. Elaborados al momento con ingredientes frescos del día.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-2 pt-2 justify-center md:justify-start">
              <div className="flex items-center gap-2 text-white/90 text-xs bg-white/15 px-3.5 py-2 rounded-xl border border-white/10">
                <MapPin className="w-4 h-4 text-white shrink-0" />
                <span>{RESTAURANT_INFO.direccion}</span>
              </div>
            </div>
          </div>

          <div className="relative shrink-0 z-10 w-full md:w-80 h-44 rounded-2xl bg-white/10 border-2 border-dashed border-white/30 flex items-center justify-center text-center p-4">
            <span className="font-display font-bold text-sm tracking-wider uppercase opacity-85 text-white flex items-center gap-2">
              <Compass className="w-5 h-5 animate-pulse text-sky-200" />
              Acá va imagen
            </span>
          </div>
        </section>

        {/* Live Search Section */}
        <section className="mb-10 max-w-4xl mx-auto">
          <div className="space-y-4">
            <div className="relative">
              <span className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <Search className="w-5 h-5 text-brand-primary" />
              </span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar ceviche, arroz, causa, chicharrón..."
                className="w-full pl-12 pr-4 py-3.5 bg-brand-card border border-brand-primary/20 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent font-medium text-text-title placeholder:text-text-body/50 transition-all duration-300"
              />
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm('')}
                  className="absolute inset-y-0 right-4 flex items-center text-text-body/60 hover:text-text-title"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Quick status message */}
            <div className="flex items-center gap-2 text-xs font-semibold text-text-subtitle bg-brand-primary/5 p-3 rounded-xl border border-brand-primary/10">
              <Sparkles className="w-4 h-4 text-brand-primary" />
              <span>{RESTAURANT_INFO.notas_contacto}</span>
            </div>
          </div>
        </section>

        {/* Menu Listings Container */}
        <section className="space-y-12">
          {filteredMenu.map((category) => (
            <div key={category.categoria} className="space-y-6">
              
              {/* Category Header */}
              <div className="flex items-center gap-4">
                <div className="h-0.5 bg-gradient-to-r from-brand-primary to-transparent flex-grow"></div>
                <h3 className="font-display font-extrabold text-2xl md:text-3xl text-text-title tracking-tight flex items-center gap-2 shrink-0">
                  <UtensilsCrossed className="w-6 h-6 text-brand-primary" />
                  {category.categoria}
                </h3>
                <div className="h-0.5 bg-gradient-to-l from-brand-primary to-transparent flex-grow"></div>
              </div>

              {/* Menu Grid - 2 columns style requested */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <AnimatePresence mode="popLayout">
                  {category.items.map((item) => (
                    <motion.div
                      layout
                      key={item.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      className="bg-brand-card border border-brand-primary/10 rounded-2xl p-4 shadow-sm hover:shadow-md hover:border-brand-primary/30 transition-all duration-300 flex flex-row gap-4 group relative overflow-hidden"
                    >
                      {/* Dish Image Box Placeholder */}
                      <div className="w-24 h-24 md:w-28 md:h-28 rounded-xl bg-brand-bg border border-brand-primary/10 flex flex-col items-center justify-center shrink-0 text-center p-2 relative overflow-hidden group-hover:bg-brand-primary/5 transition-all duration-300">
                        <UtensilsCrossed className="w-5 h-5 text-brand-primary/50 mb-1.5" />
                        <span className="text-[9px] font-bold text-text-subtitle/60 uppercase tracking-wide leading-none">
                          Acá va imagen
                        </span>
                        <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-brand-primary/5 rounded-full blur-md"></div>
                      </div>

                      {/* Dish Information */}
                      <div className="flex flex-col justify-between flex-grow">
                        <div>
                          {item.popular && (
                            <span className="inline-flex items-center gap-0.5 bg-brand-highlight/10 text-brand-highlight text-[9px] font-bold px-2.5 py-0.5 rounded-full mb-1">
                              <Sparkles className="w-2.5 h-2.5" />
                              Recomendado
                            </span>
                          )}
                          <div className="flex justify-between items-start gap-2">
                            <h4 className="font-display font-bold text-sm md:text-base text-text-title group-hover:text-brand-primary transition-colors duration-200 leading-snug">
                              {item.nombre}
                            </h4>
                            <span className="font-display font-extrabold text-sm md:text-base text-text-price shrink-0">
                              S/ {item.precio.toFixed(2)}
                            </span>
                          </div>
                          
                          <p className="text-[11px] md:text-xs text-text-body/80 mt-1 leading-normal font-normal">
                            {item.descripcion || "Plato fresco elaborado con la auténtica receta norteña de Piura."}
                          </p>
                        </div>

                        {/* Add to order interaction */}
                        <div className="mt-3 pt-2 border-t border-brand-primary/5 flex items-center justify-between">
                          <span className="text-[9px] font-semibold text-text-subtitle/50 uppercase">
                            Carta Marina
                          </span>
                          
                          <button
                            onClick={() => addToCart(item)}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-bg hover:bg-brand-primary hover:text-white text-brand-primary font-bold text-[11px] transition-all duration-200 shadow-sm active:scale-95 cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                            <span>Agregar</span>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {category.items.length === 0 && (
                <div className="text-center py-10 bg-brand-card/50 rounded-2xl border border-dashed border-brand-primary/10">
                  <p className="text-sm text-text-body">No encontramos platos que coincidan con tu búsqueda.</p>
                </div>
              )}
            </div>
          ))}
        </section>

      </main>

      {/* Floating Shopping Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black z-50"
            />
            
            {/* Drawer */}
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full sm:max-w-md bg-white z-50 shadow-2xl flex flex-col"
            >
              {/* Header */}
              <div className="p-4 border-b border-brand-primary/10 flex items-center justify-between bg-brand-bg">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-brand-primary" />
                  <span className="font-display font-extrabold text-lg text-text-title">Mi Pedido</span>
                  <span className="text-xs bg-brand-primary/20 text-brand-primary font-bold px-2 py-0.5 rounded-full">
                    {totalItemsCount}
                  </span>
                </div>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="p-1 rounded-full hover:bg-brand-primary/10 text-text-title transition-all"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-grow overflow-y-auto p-4 space-y-4">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
                    <div className="w-16 h-16 rounded-full bg-brand-bg flex items-center justify-center text-brand-primary/60">
                      <ShoppingBag className="w-8 h-8" />
                    </div>
                    <div>
                      <h5 className="font-display font-bold text-text-title">Tu carrito está vacío</h5>
                      <p className="text-xs text-text-body mt-1">Explora la carta y agrega tus platos norteños favoritos.</p>
                    </div>
                  </div>
                ) : (
                  cart.map((item) => (
                    <motion.div 
                      key={item.id}
                      layout
                      className="p-3 bg-brand-bg/50 rounded-xl border border-brand-primary/5 flex items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <span className="font-display font-bold text-sm text-text-title leading-tight block">
                          {item.nombre}
                        </span>
                        {item.customization && (
                          <div className="flex flex-wrap gap-1">
                            <span className="text-[9px] bg-red-50 text-red-600 font-bold px-1.5 py-0.5 rounded border border-red-100">
                              🌶️ {item.customization.picante}
                            </span>
                            <span className="text-[9px] bg-sky-50 text-sky-600 font-bold px-1.5 py-0.5 rounded border border-sky-100">
                              🍋 {item.customization.acompanamiento}
                            </span>
                          </div>
                        )}
                        <span className="text-xs font-bold text-text-price block">
                          S/ {(item.precio * item.quantity).toFixed(2)}
                        </span>
                      </div>

                      <div className="flex items-center gap-2.5 shrink-0">
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="w-7 h-7 rounded-lg bg-white border border-brand-primary/10 flex items-center justify-center text-text-title hover:bg-red-50 hover:text-red-500 hover:border-red-200 transition-all duration-200"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-bold text-sm text-text-title w-4 text-center">{item.quantity}</span>
                        <button
                          onClick={() => addToCart(item, item.customization)}
                          className="w-7 h-7 rounded-lg bg-white border border-brand-primary/10 flex items-center justify-center text-text-title hover:bg-brand-primary/10 hover:text-brand-primary transition-all duration-200"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {/* Order Success Screen */}
              {showOrderSuccess && (
                <div className="absolute inset-0 bg-white z-50 flex flex-col items-center justify-center p-6 text-center space-y-4">
                  <div className="w-20 h-20 rounded-full bg-brand-highlight/10 flex items-center justify-center text-brand-highlight">
                    <Check className="w-12 h-12" />
                  </div>
                  <div>
                    <h4 className="font-display font-extrabold text-xl text-text-title">¡Pedido Enviado!</h4>
                    <p className="text-xs text-text-body mt-2">
                      Te estamos redirigiendo a WhatsApp para finalizar la coordinación con nuestro equipo.
                    </p>
                  </div>
                </div>
              )}

              {/* Footer Checkout Summary */}
              {cart.length > 0 && (
                <div className="p-4 border-t border-brand-primary/10 bg-white space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-text-body">Subtotal</span>
                    <span className="font-bold text-text-title">S/ {cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm pb-2 border-b border-brand-primary/5">
                    <span className="font-medium text-text-body">Envío / Delivery</span>
                    <span className="text-xs text-brand-highlight font-bold">Por coordinar</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-display font-extrabold text-base text-text-title">Total Estimado</span>
                    <span className="font-display font-extrabold text-xl text-text-price">
                      S/ {cartTotal.toFixed(2)}
                    </span>
                  </div>

                  <button
                    onClick={handleSendWhatsApp}
                    className="w-full py-3.5 rounded-2xl bg-brand-highlight hover:bg-green-600 text-white font-bold flex items-center justify-center gap-2 shadow-lg shadow-green-600/20 active:scale-95 transition-all duration-300 mt-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Enviar Pedido a WhatsApp</span>
                  </button>
                  
                  <button
                    onClick={clearCart}
                    className="w-full py-2 rounded-xl text-xs font-semibold text-red-500 hover:bg-red-50 transition-all duration-200"
                  >
                    Vaciar Carrito
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Floating Bottom Action Bar */}
      <AnimatePresence>
        {totalItemsCount > 0 && !isCartOpen && (
          <motion.div
            initial={{ y: 80, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 80, opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="fixed bottom-6 inset-x-4 z-40 max-w-md mx-auto"
          >
            <button
              onClick={() => setIsCartOpen(true)}
              className="w-full bg-brand-primary hover:bg-brand-secondary text-white font-display font-extrabold px-6 py-4 rounded-2xl flex items-center justify-between shadow-2xl shadow-brand-primary/30 hover:shadow-brand-primary/45 transition-all duration-300 active:scale-95 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-white text-brand-primary flex items-center justify-center font-bold text-sm">
                  {totalItemsCount}
                </div>
                <span className="text-sm md:text-base">Ver Pedido</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm md:text-base bg-white/20 px-3 py-1 rounded-xl">
                  S/ {cartTotal.toFixed(2)}
                </span>
                <ChevronRight className="w-5 h-5 text-white/80" />
              </div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Details */}
      <footer className="max-w-6xl mx-auto px-4 mt-20 text-center border-t border-brand-primary/10 pt-8 pb-10 space-y-4">
        <div className="flex justify-center items-center gap-2">
          <UtensilsCrossed className="w-5 h-5 text-brand-primary" />
          <span className="font-display font-bold text-text-title">{RESTAURANT_INFO.nombre}</span>
        </div>
        <p className="text-xs text-text-body max-w-md mx-auto">
          📍 {RESTAURANT_INFO.direccion}
        </p>
        <p className="text-xs text-text-subtitle font-medium">
          📞 Contáctanos: {RESTAURANT_INFO.telefonos.join(" / ")}
        </p>
        <div className="text-[10px] text-text-body/60">
          © {new Date().getFullYear()} La Escapada de Piura. Todos los derechos reservados.
        </div>
      </footer>
    </div>
  )
}
