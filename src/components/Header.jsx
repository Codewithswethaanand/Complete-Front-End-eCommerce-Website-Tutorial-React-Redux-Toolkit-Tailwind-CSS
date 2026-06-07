import React, { useState } from "react";
import { FaSearch, FaUser, FaHeart, FaShoppingCart, FaTimes } from "react-icons/fa";

export default function Header() {
  const [openMenu, setOpenMenu] = useState(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <header className="w-full bg-white shadow-md sticky top-0 z-50 relative">

      {/* ================= HEADER TOP ================= */}
      <div className="flex items-center justify-between px-4 md:px-6 py-3">

        {/* LOGO */}
        <a href="/" className="flex items-center">
          <img
            itemProp="logo"
            src="//www.voylla.com/cdn/shop/files/images_32d94b51-61af-40f0-9531-c5af90307469.png?v=1767080459"
            width="450"
            height="112"
            alt="VOYLLA"
            className="w-[120px] md:w-[160px] object-contain"
          />
        </a>

        {/* ================= NAV MENU ================= */}
        <nav className="hidden lg:flex gap-8 text-sm font-medium">

          <NavItem label="Women" menuKey="women" setOpenMenu={setOpenMenu} />

          <NavItem label="Collections" menuKey="collections" setOpenMenu={setOpenMenu} />

          <NavItem label="Men" menuKey="men" setOpenMenu={setOpenMenu} />

          <a href="/wedding" className="cursor-pointer hover:text-pink-500">
            Wedding
          </a>

          <NavItem label="VOYLLA PRECIOUS" menuKey="precious" setOpenMenu={setOpenMenu} />
        </nav>

        {/* ================= RIGHT ICONS ================= */}
        <div className="flex items-center gap-4">

          {/* SEARCH */}
          <div className="hidden md:flex items-center border-b border-gray-400">
            <input
              type="text"
              placeholder="Search"
              className="outline-none px-2 py-1 w-28 lg:w-40"
            />
            <FaSearch className="text-gray-500" />
          </div>

          {/* LOGIN */}
          <FaUser className="cursor-pointer" onClick={() => setLoginOpen(true)} />

          {/* WISHLIST */}
          <a href="https://www.voylla.com/pages/wishlist">
            <FaHeart />
          </a>

          {/* CART */}
          <FaShoppingCart className="cursor-pointer" onClick={() => setCartOpen(true)} />
        </div>
      </div>

      {/* ================= FULL WIDTH MEGA MENU ================= */}
      {openMenu && (
        <div
          onMouseLeave={() => setOpenMenu(null)}
          className="absolute left-0 top-full w-full bg-[#f7f1f2] shadow-xl border-t z-40"
        >
          <div className="px-10 py-8">

            {openMenu === "women" && <MegaWomen />}
            {openMenu === "collections" && <MegaCollections />}
            {openMenu === "men" && <SimpleMenu items={menItems} />}
            {openMenu === "precious" && <MegaPrecious />}

          </div>
        </div>
      )}

      {/* ================= LOGIN MODAL ================= */}
      {loginOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white w-80 p-5 rounded relative">
            <FaTimes
              className="absolute top-2 right-2 cursor-pointer"
              onClick={() => setLoginOpen(false)}
            />

            <h2 className="text-lg font-semibold mb-3">Login</h2>

            <input className="w-full border p-2 mb-2" placeholder="Email" />
            <input className="w-full border p-2 mb-2" placeholder="Phone" />
            <input className="w-full border p-2 mb-4" placeholder="OTP" />

            <button className="w-full bg-black text-white py-2">
              Login
            </button>
          </div>
        </div>
      )}

      {/* ================= CART SIDEBAR ================= */}
      {cartOpen && (
        <div className="fixed inset-0 bg-black/50 flex justify-end z-50">
          <div className="w-full sm:w-[400px] bg-white h-full p-4 overflow-auto">

            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold">Cart</h2>
              <FaTimes className="cursor-pointer" onClick={() => setCartOpen(false)} />
            </div>

            <p className="mt-3 font-semibold">Cart 1</p>

            {/* ITEM */}
            <div className="border p-2 mt-3">
              <p className="font-medium">Navratan Moonlight Dangle Earrings</p>
              <p>Qty: 1</p>
              <p className="text-green-600">₹ 1,319</p>
            </div>

            {/* RECOMMENDATIONS */}
            <h3 className="mt-4 font-semibold">You will also love these!</h3>

            {cartItems.map((item, i) => (
              <div key={i} className="border p-2 mt-2">
                <p className="text-sm">{item.name}</p>
                <p className="text-sm">{item.price}</p>
                <button className="text-blue-500 text-sm">Add</button>
              </div>
            ))}

            {/* TOTAL */}
            <div className="border-t mt-4 pt-3">
              <p>Subtotal: ₹ 1,319</p>
              <button className="w-full bg-black text-white py-2 mt-2">
                Checkout
              </button>
            </div>

          </div>
        </div>
      )}
    </header>
  );
}

/* ================= NAV ITEM ================= */
function NavItem({ label, menuKey, setOpenMenu }) {
  return (
    <div
      onMouseEnter={() => setOpenMenu(menuKey)}
      className="cursor-pointer hover:text-pink-500"
    >
      {label}
    </div>
  );
}

/* ================= DATA ================= */
const menItems = ["New Launch", "Kings of Rajasthan", "Eclipse"];

const cartItems = [
  { name: "Navratan Gem Radiance Dangle Earrings", price: "₹ 1,439" },
  { name: "Navratan Starlit Gems Dangle Earrings", price: "₹ 1,169" },
  { name: "Navratan Liquid Radiance Dangle Earrings", price: "₹ 419" }
];

/* ================= WOMEN MENU ================= */
function MegaWomen() {
  return (
    <div className="grid grid-cols-3 gap-10 text-sm">

      <MenuBlock
        title="Shop by Category"
        items={[
          "Earrings","Necklace Sets","Necklace","Ring","Nose Ring","Mangalsutra",
          "Hair Accessories","Bangles & Bracelet","Maang Tikka","Anklet","Watches","Bags","Others"
        ]}
      />

      <MenuBlock
        title="Shop by Look"
        items={[
          "Gold Radiance","Oxidised Jewels","Temple Jewellery","Silver",
          "Pearl / Beaded","Kundan","American Diamond","Contemporary"
        ]}
      />

      <MenuBlock
        title="Shop by Price"
        items={["Under 999","999-1499","1499-1999","2000 & above"]}
      />
    </div>
  );
}

/* ================= COLLECTIONS ================= */
function MegaCollections() {
  const items = [
    "New Launch","Fractals In Nature","Phulwari","Threads Of Royalty","Flow Tide",
    "Wedding","Queens of Rajasthan","Shahi Dwar","Royal Romance","Navratna",
    "Kings of Rajasthan","Gota Patti","Heer","Best Sellers","Valentines Day",
    "Pashmina","Zodiac","Boho Tribe","Madhubani","Jewels of Taj"
  ];

  return (
    <div className="grid grid-cols-4 gap-6 text-sm">
      {items.map((i, idx) => (
        <p key={idx} className="hover:text-pink-500 cursor-pointer">
          {i}
        </p>
      ))}
    </div>
  );
}

/* ================= PRECIOUS ================= */
function MegaPrecious() {
  const items = [
    "Lab Grown Diamonds","Pendant","Earrings","Necklace","Sterling Silver",
    "Couple Rings","Pendant Sets","Initials","Silver Coins","New Arrivals",
    "Valentines Day","Vines","Cave Chronicles","Best Sellers","Bloom"
  ];

  return (
    <div className="grid grid-cols-4 gap-6 text-sm">
      {items.map((i, idx) => (
        <p key={idx} className="hover:text-pink-500 cursor-pointer">
          {i}
        </p>
      ))}
    </div>
  );
}

/* ================= SIMPLE MENU ================= */
function SimpleMenu({ items }) {
  return (
    <div className="grid grid-cols-3 gap-4 text-sm">
      {items.map((i, idx) => (
        <p key={idx} className="hover:text-pink-500 cursor-pointer">
          {i}
        </p>
      ))}
    </div>
  );
}

/* ================= MENU BLOCK ================= */
function MenuBlock({ title, items }) {
  return (
    <div>
      <h4 className="font-semibold mb-3">{title}</h4>
      <div className="space-y-2">
        {items.map((i, idx) => (
          <p key={idx} className="hover:text-pink-500 cursor-pointer">
            {i}
          </p>
        ))}
      </div>
    </div>
  );
}