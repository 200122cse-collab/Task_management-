import { Link } from "react-router-dom";

const Register = () => {
  return (
    <div className="min-h-screen px-4 py-28 flex items-center justify-center">
      
      <div className="w-full max-w-md">
        
        <div className="backdrop-blur-2xl bg-white/20 border border-white/30 shadow-2xl rounded-2xl p-8">

          {/* Title */}
          <h2 className="text-4xl font-bold text-center mb-6">
            Register For New Account
          </h2>

          {/* Form */}
          <form className="space-y-5">

            {/* Name */}
            <div>
              <label className="block font-medium mb-1">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your full name"
                className="input input-bordered w-full"
              />
            </div>

            {/* Photo */}
            <div>
              <label className="block font-medium mb-1">
                Photo
              </label>

              <input
                type="file"
                accept="image/*"
                className="input input-bordered w-full"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block font-medium mb-1">
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="input input-bordered w-full"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block font-medium mb-1">
                Password
              </label>

              <input
                type="password"
                placeholder="Enter your password"
                className="input input-bordered w-full"
              />
            </div>

            {/* Button */}
            <button className="btn btn-primary w-full">
              Register
            </button>

            {/* Login Link */}
            <p className="text-center mt-3">
              Already registered?{" "}
              <Link
                to="/auth/login"
                className="text-green-600 font-semibold hover:underline"
              >
                Login
              </Link>
            </p>

          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;