import * as yup from "yup";

export const registerSchema = yup.object().shape({
  fullName: yup.string()
    .required("Full Name is required")
    .min(3, "Minimum 3 characters"),

  email: yup.string()
    .required("Email is required")
    .email("Invalid email format"),

  password: yup.string()
    .required("Password is required")
    .min(8, "Minimum 8 characters")
    .matches(/\d/, "Must include at least 1 number"),

  confirmPassword: yup.string()
    .required("Confirm Password is required")
    .oneOf([yup.ref("password")], "Passwords must match"),

  terms: yup.boolean()
    .oneOf([true], "You must accept the terms"),
}); 