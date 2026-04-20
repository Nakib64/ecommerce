export const UI_STRINGS = {
  cart: {
    title: "Your Cart",
    emptyMessage: "Your cart is currently empty.",
    startShoppingLabel: "Start Shopping",
    subtotalLabel: "Subtotal",
    disclaimer: "Shipping, taxes, and discounts calculated at checkout.",
    checkoutLabel: "Checkout Now",
    continueShoppingLabel: "Continue Shopping"
  },
  auth: {
    loginTitle: "Login with your email & password",
    emailLabel: "Email",
    emailPlaceholder: "Enter your email",
    passwordLabel: "Password",
    passwordPlaceholder: "Enter your password",
    rememberMeLabel: "Remember me",
    forgotPasswordLabel: "Forgot password?",
    loginButtonLabel: "Login",
    backgroundProductImage: "/auth_bg.webp",
  },
  collectionPage: {
    banner: "/hero/hero_slide_1.webp",
    noMoreResult: "No more style in this collection",
    noMatch: "No products match your current filters.",
    ui: {
      refineBy: "Refine By",
      showProducts: "Show {count} Products",
      home: "Home",
      filters: "Filters",
      clearAll: "Clear All",
      sortLabel: "Sort:",
      backToTop: "Back To Top",
      resetFilters: "Reset Filters",
      productsFound: "{count} Products Found"
    },
    sortOptions: [
      { label: 'Newest', value: 'newest' },
      { label: 'Price: High to Low', value: 'price-high' },
      { label: 'Price: Low to High', value: 'price-low' },
      { label: 'Best Selling', value: 'best-selling' }
    ],
    filters: undefined as any
  },
  footer: {
     columns: [
      {
        title: "Popular Sneakers",
        categories: [
          { name: 'Yeezy', links: ['Yeezy 350', 'Yeezy 380', 'Foamrunner', 'Slide'] },
          { name: 'Air Jordan', links: ['Air Jordan 1 Low', 'Air Jordan 1 Mid', 'Air Jordan 1 High'] },
          { name: 'Nike', links: ['Nike Dunk High', 'Nike Dunk Low', 'Nike Air Force 1'] }
        ]
      },
      {
        title: "More Categories",
        categories: [
          { name: 'Performance', links: ['ASICS', 'Hoka', 'ON Running'] },
          { name: 'Lifestyle', links: ['New Balance', 'Streetwear', 'Accessories'] }
        ]
      }
    ],
    quickLinks: [
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "Authentication Process", href: "/authentication-process" },
      { label: "Shipping Policy", href: "/shipping-policy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Return Policy", href: "/return-policy" }
    ],
  },
  dashboard: {
    welcome: "Welcome back, {name}",
    subtitle: "Here's what's happening with your account today.",
    recentOrdersTitle: "Recent Orders",
    earlyAccess: {
      title: "Join the Early Access List",
      desc: "Get notified first for the hottest drops and exclusive member-only releases.",
      button: "Enable Alerts"
    },
    address: {
      title: "Saved Shipping Address",
      name: "John Doe",
      street: "Flat 3B, Mukund Building, 20 SV Road",
      area: "Bandra West, Mumbai 400050"
    },
    ui: {
      viewAll: "View All",
      editAddress: "Edit Address",
    },
    wishlistPage: {
      title: "Your Wishlist",
      subtitle: "Keep track of the grails you're eyeing.",
      emptyTitle: "Your wishlist is empty",
      emptySubtitle: "Start adding items you love to keep track of them.",
      exploreButton: "Explore Collections",
      outOfStock: "Out of Stock",
      addToCart: "Add to Cart"
    },
    rewardsPage: {
      title: "Hype Rewards",
      subtitle: "Your loyalty deserves premium treatment.",
      progressTitle: "Next Level Status",
      pointsSuffix: "XP to next level",
      historyTitle: "Points History",
      referral: {
         title: "Refer a friend\nEarn ₹500 credits",
         desc: "Share your unique code with friends and get credits when they make their first purchase.",
         code: "HYPE-7X92-KL0P",
         button: "Invite Friends"
      },
      perks: [
        { title: 'Early Access', desc: 'Get notified 24h before major drops' },
        { title: 'Free Shipping', desc: 'No minimum order on all domestic deliveries' },
        { title: 'Birthday Gift', desc: 'Exclusive discount code on your special day' }
      ]
    },
  }
};
