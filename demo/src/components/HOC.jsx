const Dashboard = () => {
  return <h1>Welcome to Dashboard</h1>;
};

function withAuth(Component) {
  return function EnhancedComponent(props) {
    const isLogged = false;

    if (!isLogged) {
      return <h2>Please Login</h2>;
    }
    return <Component {...props} />;
  };
}

const ProtectedDashboard = withAuth(Dashboard);

const HOC = () => {
  return <ProtectedDashboard />;
};

export default HOC;
