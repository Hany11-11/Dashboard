const Footer = ({ email, phone, address }) => {
  return (
    <footer className="bg-gray-200 p-4 text-center text-sm">
      <p>Email: {email}</p>
      <p>Phone: {phone}</p>
      <p>Address: {address}</p>
    </footer>
  );
}
export default Footer;
