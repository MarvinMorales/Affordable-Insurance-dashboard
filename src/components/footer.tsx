const FooterSection = () => {
  return (
    <footer className="bg-white-800 text-gray-600 border-t border-t-gray-200 py-4">
      <div className="container mx-auto text-center text-[12px]">
        <p>&copy; {new Date().getFullYear()} Virtual Assist. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default FooterSection;