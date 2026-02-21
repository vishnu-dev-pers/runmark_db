const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "0 2rem",
      }}
    >
      {children}
    </div>
  );
};

export default Layout;
