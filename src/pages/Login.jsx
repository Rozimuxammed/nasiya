import { useRef, useState } from "react";
import { KeyRound, UserPen, Eye, EyeOff, RefreshCcw } from "lucide-react";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { security } from "../validations";
import { forgotPassword, login, resetPassword } from "../requests";
import { toast } from "sonner";
import logo from "../assets/LOGO.svg";
import { useDispatch, useSelector } from "react-redux";
import { setError, setLoading, setUser } from "../lib/redux/slices/auth";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [isDisabled, setIsDisabled] = useState(true);
  const [errorField, setErrorField] = useState(null);
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);
  const [resetMode, setResetMode] = useState(false); // YANGI STATE
  const emailRef = useRef(null);
  const { loading, error } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const handleForgotPassword = () => {
    if (!emailRef.current?.value.trim()) {
      emailRef.current.focus();
    } else {
      setIsForgotModalOpen(true);
    }
  };

  const handleInputChange = (e) => {
    const form = e.target.form;
    const formData = new FormData(form);
    const email = formData.get("email")?.trim();
    const password = formData.get("password")?.trim();
    setIsDisabled(!email || !password);
    dispatch(setError(null));
  };

  const hundleSubmit = (e) => {
    e.preventDefault();

    if (resetMode) {
      const formData = new FormData(e.target);
      const email = formData.get("email")?.trim();
      const otp = formData.get("code")?.trim();
      const newPassword = formData.get("newPassword")?.trim();
      if (!otp || !newPassword) {
        toast.error("Kod va yangi parolni kiriting!");
        return;
      }
      const newObj = { email, otp, newPassword };
      resetPassword(newObj).then(
        (res) => {
          toast.success(res.message);
          window.location.reload();
        },
        ({ message }) => {
          toast.error(message);
        }
      );
      return;
    }

    const formData = new FormData(e.target);
    const result = {};
    for (const [key, value] of formData.entries()) {
      result[key] = value;
    }

    const res = security(result);
    if (res) {
      const { target, message } = res;
      setErrorField(target);
      e.target[target].focus();
      toast.error(message);
    } else {
      dispatch(setLoading());
      login(result)
        .then(
          (data) => {
            dispatch(setUser(data));
            setErrorField(null);
          },
          ({ message }) => {
            setErrorField("password");
            setErrorField("email");
            dispatch(setError("Login yoki parol noto‘g‘ri"));
            toast.error(message);
            e.target["password"].focus();
            e.target["email"].focus();
          }
        )
        .finally(() => {
          dispatch(setLoading());
        });
    }
  };

  const forgetPassword = (email) => {
    forgotPassword(email)
      .then(
        (res) => {
          toast.success(res.message);
          setResetMode(true);
        },
        ({ message }) => {
          toast.error(message);
        }
      )
      .finally(() => {});
  };

  return (
    <div className="w-full h-screen container mx-auto flex items-center justify-center flex-col bg-white">
      <form onSubmit={hundleSubmit} className="space-y-4 w-[400px]">
        <img src={logo} alt="logo image" />
        <h1 className="text-2xl font-bold mb-2">
          {resetMode ? "Parolni tiklash" : "Dasturga kirish"}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          {resetMode
            ? "SMS orqali kelgan kodni va yangi parolni kiriting."
            : "Iltimos, tizimga kirish uchun login va parolingizni kiriting."}
        </p>

        {/* Email input — reset mode da ham ko'rinadi */}
        <div className="relative">
          <UserPen
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
          />
          <Input
            name="email"
            ref={emailRef}
            type="text"
            placeholder="Login"
            className={`pl-10 ${
              errorField === "email"
                ? "border-[#F94D4D] focus:border-[#F94D4D]"
                : ""
            }`}
            onChange={handleInputChange}
          />
        </div>

        {/* Oddiy login bo'lsa parol input */}
        {!resetMode && (
          <div className="relative">
            <KeyRound
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
            />
            <Input
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Parol"
              className={`pl-10 pr-10 ${
                errorField === "password"
                  ? "border-[#F94D4D] focus:border-[#F94D4D]"
                  : ""
              }`}
              onChange={handleInputChange}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        )}

        {/* Reset mode bo'lsa — kod va yangi parol inputlari */}
        {resetMode && (
          <>
            <Input
              name="code"
              type="text"
              placeholder="SMS kodi (6 xonali)"
              maxLength={6}
              className="pl-3"
            />
            <div className="relative">
              <KeyRound
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              />
              <Input
                name="newPassword"
                type={showPassword ? "text" : "password"}
                placeholder="Yangi parol"
                className="pl-10 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </>
        )}

        {!resetMode && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#F94D4D]">{error}</span>
            <span
              onClick={handleForgotPassword}
              className="text-blue-500 cursor-pointer underline"
            >
              Parolni unutdingizmi?
            </span>
          </div>
        )}

        {/* Button — resetMode ga qarab */}
        <Button
          disabled={!resetMode && isDisabled}
          className="w-full cursor-pointer"
          type="submit"
        >
          {loading ? (
            <RefreshCcw className="animate-spin" />
          ) : resetMode ? (
            "Saqlash"
          ) : (
            "Kirish"
          )}
        </Button>
        <p className="mt-36 font-normal">
          Hisobingiz yo'q bo'lsa, tizimga kirish huquqini olish uchun
          <span>
            <a
              target="_blank"
              href="https://t.me/Mirbosidovvv"
              className="text-blue-500"
            >
              {" "}
              do'kon administratori{" "}
            </a>
          </span>
          bilan bog'laning.
        </p>
      </form>

      {isForgotModalOpen && (
        <Dialog open={isForgotModalOpen} onOpenChange={setIsForgotModalOpen}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Parolni tiklash</DialogTitle>
              <DialogDescription>
                <span className="font-medium">{emailRef.current?.value}</span>{" "}
                manziliga tiklash havolasi yuboriladi.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button
                onClick={() => {
                  forgetPassword({ email: emailRef.current?.value });
                  setIsForgotModalOpen(false);
                }}
                className="bg-blue-600 hover:bg-blue-700 cursor-pointer"
              >
                OK
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
