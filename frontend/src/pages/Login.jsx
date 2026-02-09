export default function Login() {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-50">
      <div className="p-10 bg-white shadow-xl rounded-lg text-center">
        <h2 className="text-xl font-bold mb-4">Admin Access</h2>
        <button className="bg-blue-600 text-white px-6 py-2 rounded">
          Sign in with Google
        </button>
      </div>
    </div>
  );
}