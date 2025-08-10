const Navbar = ({ links }) => {
  return (
    <nav className="bg-gray-800 text-white p-4 flex space-x-6">
      {links.map((link, idx) => (
        <a key={idx} href={link.url} className="hover:underline">
          {link.label}
        </a>
      ))}
    </nav>
  );
}

export default Navbar