import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
export const Form = () => {
  const validSchema = yup.object().shape({
    fullname: yup.string().required("Fullname is required"),
    email: yup
      .string()
      .email("Please enter a valid email")
      .required("Email is required"),
    age: yup
      .number()
      .integer("Age must be an integer")
      .positive("Age must be positive")
      .min(18, "You must be at least 18 years old")
      .required("Age is required"),
    password: yup
      .string()
      .min(4, "Password must be at least 4 characters")
      .max(20, "Password must be at most 20 characters")
      .required("Password is required"),
    confirmPassword: yup
      .string()
      .min(4, "Confirm Password must be at least 4 characters")
      .max(20, "Confirm Password must be at most 20 characters")
      .oneOf([yup.ref("password")], "Passwords must match")
      .required("Confirm Password is required"),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validSchema),
  });
  const onSubmit = (data) => {
    console.log(data);
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input
        type="text"
        placeholder="fullname"
        {...register("fullname")}
      ></input>
      <p>{errors.fullname?.message}</p>
      <input type="text" placehodler="email" {...register("email")}></input>
      <p>{errors.email?.message}</p>
      <input type="number" placeholder="age" {...register("age")}></input>
      <p>{errors.age?.message}</p>
      <input
        type="password"
        placeholder="password"
        {...register("password")}
      ></input>
      <p>{errors.password?.message}</p>
      <input
        type="password"
        placeholder="confirm password"
        {...register("confirmPassword")}
      ></input>
      <p>{errors.confirmPassword?.message}</p>
      <input type="submit"></input>
    </form>
  );
};
