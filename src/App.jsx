import { useState } from 'react';
import Header from './components/Header';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';

function App() {
  const [header, setHeader] = useState({ title: 'My Dashboard', image: '' });
  const [links, setLinks] = useState([{ label: 'Home', url: '#' }, { label: 'About', url: '#' }, { label: 'Contact', url: '#' }]);
  const [footer, setFooter] = useState({ email: '', phone: '', address: '' });

  return (
    <div className="max-w-4xl mx-auto">
      <Header title={header.title} image={header.image} />
      <Navbar links={links} />
      <Dashboard
        updateHeader={(title, image) => setHeader({ title, image })}
        updateNavbar={setLinks}
        updateFooter={(email, phone, address) => setFooter({ email, phone, address })}
      />
      <Footer email={footer.email} phone={footer.phone} address={footer.address} />
    </div>
  );
}

export default App;
