import { Link } from "react-router-dom";

const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 pt-24">
      
      <div className="w-full max-w-md">
        
        <div className="backdrop-blur-2xl bg-white/20 border border-white/30 shadow-2xl rounded-2xl p-8">

          {/* Title */}
          <h2 className="text-4xl font-semibold text-center mb-6">
            Login to Your Account
          </h2>

          {/* Form */}
          <form className="space-y-5">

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

            {/* Forgot */}
            <div className="text-right">
              <Link className="text-sm text-red-500 underline">
                Forgot password?
              </Link>
            </div>

            {/* Terms */}
            <label className="flex items-center gap-2">
              <input type="checkbox" className="checkbox" />
              <span>Accept Terms and Conditions</span>
            </label>

            {/* Button */}
            <button className="btn btn-primary w-full">
              Login
            </button>

            {/* Social (UI only placeholder) */}
            <div className="text-center">
              <button className="btn btn-outline w-full mt-2">
                Continue with Google
              </button>
            </div>

            {/* Register Link */}
            <p className="text-center mt-3">
              New here?{" "}
              <Link
                to="/auth/register"
                className="text-green-600 font-semibold hover:underline"
              >
                Create an account
              </Link>
            </p>

          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;