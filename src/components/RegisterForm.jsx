import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { registerSchema } from "../validation/registerSchema";
import "../App.css";

const RegisterForm = () => {
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(registerSchema),
  });

  const onSubmit = (data) => {
    console.log(data);
    setSuccess(true);
    reset();
  };

  return (
    <div className="container">
      <h2>Registeration Form</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="form">

        <div className="form-group">
          <label htmlFor="fullName">Full Name</label>
          <input id="fullName" type="text" {...register("fullName")} />
          <p className="error">{errors.fullName?.message}</p>
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" {...register("email")} />
          <p className="error">{errors.email?.message}</p>
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" {...register("password")} />
          <p className="error">{errors.password?.message}</p>
        </div>

        <div className="form-group">
          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            id="confirmPassword"
            type="password"
            {...register("confirmPassword")}
          />
          <p className="error">{errors.confirmPassword?.message}</p>
        </div>

        <div className="form-group checkbox">
          <label>
            <input type="checkbox" {...register("terms")} />
            I accept all the Terms & Conditions
          </label>
          <p className="error">{errors.terms?.message}</p>
        </div>

        <button type="submit">Register</button>
      </form>

      {success && <p className="success">Registration was done successfully!</p>}
    </div>
  );
};

export default RegisterForm;