import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { CheckCircle, ShoppingBag } from "lucide-react";

const inputClasses =
  "w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-white text-gray-900";
const inputErrorClasses =
  "border-red-500 focus:ring-red-500";
const errorTextClasses = "mt-2 text-sm font-medium text-red-500 flex items-center gap-2";

function ErrorMessage({ message }) {
  if (!message) {
    return null;
  }

  return (
    <span className="flex items-start gap-2">
      <svg
        aria-hidden="true"
        className="mt-0.5 h-4 w-4 text-red-500 flex-shrink-0"
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path
          fillRule="evenodd"
          d="M10 18a8 8 0 100-16 8 8 0 000 16zm-.75-10.5a.75.75 0 011.5 0v4a.75.75 0 01-1.5 0v-4zm.75 8.5a1 1 0 100-2 1 1 0 000 2z"
          clipRule="evenodd"
        />
      </svg>
      <span>{message}</span>
    </span>
  );
}

export function SignupForm({ ...props }) {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({ mode: "onBlur" });

  const onSubmit = (data) => {
    alert(JSON.stringify(data, null, 2));
    navigate("/products");
  };

  return (
    <>
      {/* Fixed Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-gray-900">
            <ShoppingBag className="text-blue-600" size={28} />
            <span>ModernMart</span>
          </Link>
          <Link to="/" className="text-gray-700 hover:text-blue-600 transition font-medium">
            Back to Home
          </Link>
        </div>
      </nav>

      <div className="flex min-h-screen items-center justify-center px-4 py-12 pt-24 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Benefits */}
          <div className="hidden md:block">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">
              Join ModernMart Today
            </h2>
            <div className="space-y-6">
              {[
                { title: "Exclusive Deals", desc: "Access member-only discounts and early sales" },
                { title: "Fast Checkout", desc: "Save your info for quick and easy purchases" },
                { title: "Track Orders", desc: "Real-time updates on your shipments" },
                { title: "Rewards Program", desc: "Earn points on every purchase" }
              ].map((benefit, i) => (
                <div key={i} className="flex gap-4">
                  <CheckCircle className="text-green-500 flex-shrink-0" size={24} />
                  <div>
                    <h3 className="font-semibold text-gray-900">{benefit.title}</h3>
                    <p className="text-gray-600 text-sm">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Form */}
          <div>
            <Card className="w-full shadow-2xl border-0" {...props}>
              <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg">
                <CardTitle className="text-2xl">Create Account</CardTitle>
                <CardDescription className="text-blue-100">
                  Join thousands of happy customers
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-8">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <Field>
                    <FieldLabel htmlFor="name" className="text-gray-900 font-semibold mb-2 block">
                      Full Name
                    </FieldLabel>
                    <Input
                      id="name"
                      type="text"
                      placeholder="John Doe"
                      className={`${inputClasses} ${errors.name ? inputErrorClasses : ""}`}
                      {...register("name", { required: "Name is required" })}
                    />
                    <FieldError className={errorTextClasses}>
                      <ErrorMessage message={errors.name?.message} />
                    </FieldError>
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="email" className="text-gray-900 font-semibold mb-2 block">
                      Email Address
                    </FieldLabel>
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      className={`${inputClasses} ${errors.email ? inputErrorClasses : ""}`}
                      {...register("email", {
                        required: "Email is required",
                        pattern: {
                          value: /^\S+@\S+$/i,
                          message: "Invalid email address",
                        },
                      })}
                    />
                    <FieldError className={errorTextClasses}>
                      <ErrorMessage message={errors.email?.message} />
                    </FieldError>
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="username" className="text-gray-900 font-semibold mb-2 block">
                      Username
                    </FieldLabel>
                    <Input
                      id="username"
                      type="text"
                      placeholder="johndoe"
                      className={`${inputClasses} ${errors.username ? inputErrorClasses : ""}`}
                      {...register("username", {
                        required: "Username is required",
                        pattern: {
                          value: /^\S+$/,
                          message: "Username cannot contain spaces",
                        },
                      })}
                    />
                    <FieldError className={errorTextClasses}>
                      <ErrorMessage message={errors.username?.message} />
                    </FieldError>
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="password" className="text-gray-900 font-semibold mb-2 block">
                      Password
                    </FieldLabel>
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      className={`${inputClasses} ${errors.password ? inputErrorClasses : ""}`}
                      {...register("password", {
                        required: "Password is required",
                        minLength: {
                          value: 8,
                          message: "Password must be at least 8 characters",
                        },
                        pattern: {
                          value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[*@%$#]).{8,}$/,
                          message: "Must include uppercase, lowercase, number, and special character (*@%$#)",
                        },
                      })}
                    />
                    <FieldError className={errorTextClasses}>
                      <ErrorMessage message={errors.password?.message} />
                    </FieldError>
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="confirm-password" className="text-gray-900 font-semibold mb-2 block">
                      Confirm Password
                    </FieldLabel>
                    <Input
                      id="confirm-password"
                      type="password"
                      placeholder="••••••••"
                      className={`${inputClasses} ${errors.confirmPassword ? inputErrorClasses : ""}`}
                      {...register("confirmPassword", {
                        required: "Please confirm your password",
                        validate: (value) =>
                          value === watch("password") || "Passwords do not match",
                      })}
                    />
                    <FieldError className={errorTextClasses}>
                      <ErrorMessage message={errors.confirmPassword?.message} />
                    </FieldError>
                  </Field>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-8 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition font-semibold disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 active:scale-95"
                  >
                    {isSubmitting ? "Creating Account..." : "Create Account"}
                  </button>

                  <div className="text-center text-sm text-gray-600">
                    Already have an account?{" "}
                    <Link to="/register" className="text-blue-600 hover:text-blue-700 font-semibold">
                      Sign In
                    </Link>
                  </div>
                </form>
              </CardContent>
            </Card>

            {/* Terms */}
            <p className="text-xs text-gray-600 text-center mt-6">
              By creating an account, you agree to our{" "}
              <a href="#" className="text-blue-600 hover:underline">Terms of Service</a> and{" "}
              <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
