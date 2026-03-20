import Sidebar from './Sidebar';

const Layout = ({ children, title }) => {
  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-y-auto">
        <header className="bg-white shadow-sm border-b px-8 py-5">
          <h2 className="text-2xl font-semibold text-gray-800">{title}</h2>
        </header>
        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
