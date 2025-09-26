const Dashboard: React.FC = () => {
  return (
    <div className="p-4 md:p-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Welcome User!!</h1>

      <div className="card w-full max-w-2xl bg-white shadow-2xl rounded-2xl p-6">
        <p className="text-gray-600">
          This is your dashboard content. You can add widgets, charts, and other
          information here.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
