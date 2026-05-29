KioMart - Indian E-Commerce Hub

KioMart is a lightweight, high-performance, and fully responsive single-page e-commerce storefront web application designed specifically for the Indian digital retail landscape. Built entirely using a frontend stack with modern utility-first styling, the application mimics high-end production e-commerce platforms by handling client-side routing state, data parsing, localized monetary logic, dynamic search querying, filtering algorithms, and state persistence natively.

---

🚀 Key Features

1. Dynamic Product Catalog & Engine
* **Structured In-Memory Database:** Powered by a clean JavaScript object relational matrix consisting of essential consumer goods across diverse categories like Electronics, Accessories, Apparel, Home & Kitchen, and Groceries.
* **Intuitive Search Filters:** Real-time dual query filters binding global search strings via inputs deployed across standalone desktop navigation systems and collapsible mobile layouts.
* **Contextual Multi-Criteria Sorting:** Client-side list processing configurations allowing end-users to change display rankings smoothly by lowest-to-highest price points, highest-to-lowest price points, or curated top review scores.

2. Functional Side-Drawer Shopping Cart
* **State Persistence Engine:** Integrates browser localStorage hooks (kiomart_cart) to capture shopper progress persistently across page reloads.
* **Interactive Multipliers:** Fluid interface controllers enabling micro-mutations on specific cart element indexes—incrementing volume bounds, recalculating localized pricing dynamically, or cleanly purging explicit items.
* **Localized Finance Processing:** Generates instantaneous algorithmic checkout updates accounting for:
    * **GST Taxation Standard:** Explicit evaluation tracking standard domestic Indian consumption rules (18% flat service assessment).
    * **Smart Shipping Multipliers:** Built-in programmatic threshold rules enforcing standard delivery handling adjustments (e.g., automated waive criteria triggering FREE shipping configurations on orders totaling above ₹1,499.00; otherwise flat ₹79.00).

3. Native Indian Localized Checkout Modal
* **Modular Modal Framework:** Accessible, layered checkout forms completely isolating core contact capturing variables (Name, Email, Address).
* **Localized Payment Validations:** Custom payment architecture natively configured for popular choices in the Indian market:
    * **Cash on Delivery (COD)** (Default mode)
    * **UPI (Unified Payments Interface):** Live regex parsing enforcing syntax compliance for apps like Google Pay, PhonePe, or Paytm.
    * **Credit/Debit Cards:** Dynamic input masks expecting precise card arrays checked using standard quantitative length assertions.

🛠️ Architecture & Tech Stack

The application relies strictly on standard frontend technologies, optimizing operational performance by minimizing bulky runtime compilation steps:

* **Markup Foundation:** Semantic HTML5 structure providing accessible hooks for assistive technologies and clear layouts.
* **Styling Engine:** Tailored utilizing the Tailwind CSS CDN asset library, capitalizing on modern grid paradigms (grid-cols-1 sm:grid-cols-2 lg:grid-cols-3), responsive layout containers, and smooth CSS transitions (transition: transform 0.3s ease-in-out).
* **Core Controller Logic:** Native ES6+ Vanilla JavaScript managing runtime UI cycles, rendering templates dynamically using string literals, capturing functional user events, and checking code boundaries without relying on heavy third-party framework layers.



