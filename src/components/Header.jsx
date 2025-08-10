const Header = ({ title, image }) => {
  return (
    <header className="bg-blue-500 text-white p-4 flex items-center justify-between">
      <h1 className="text-2xl font-bold">{title}</h1>
      {image && <img src={image} alt="Header" className="h-16 rounded" />}
    </header>
  );
}
export default Header;
