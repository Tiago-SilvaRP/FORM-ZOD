import { z } from "zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "./ErrorMessage";
import { Label } from "../LabelForm";
import { InputForm } from "../InputForm";

const registerUseFormSchema = z.object({
  email: z.email("Preencha o e-mail corretamente!")
    .min(1, "O e-mail é obrigatório!"),
  phone: z.string().min(10, "O telefone deve ter no mínimo 10 caracteres!")
    .max(11, "O telefone deve ter no máximo 11 caracteres!")
    .regex(/^\d+$/, "O telefone deve conter apenas números!"),
  password: z.string().min(6, "A senha deve ter no mínimo 6 caracteres!"),
  confirmPassword: z.string()
    .min(6, "A confirmação de senha deve ter no mínimo 6 caracteres!"),
}).refine(data => data.password === data.confirmPassword, {
  message: "As senhas não coincidem!",
  path: ["confirmPassword"],
});

type RegisterUseFormeData = z.infer<typeof registerUseFormSchema>;

export const Form = () => {
  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting },
  } = useForm<RegisterUseFormeData>({
    mode: 'onBlur',
    criteriaMode: 'all',
    resolver: zodResolver(registerUseFormSchema),
  });

  const onSubmit: SubmitHandler<RegisterUseFormeData> = async (
    data: RegisterUseFormeData) => {
    await fetch("http://localhost:3000/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
  };

  return (
    <form
      className="flex flex-col align-start bg-gray-900 p-8 rounded-lg"
      onSubmit={handleSubmit(onSubmit)}>
      <Label
        htmlFor="email">
        E-mail
      </Label>
      <InputForm
        type="email"
        id="email"
        placeholder="Informe seu email"
        {...register("email")}
      />

      <ErrorMessage message={errors?.email?.message} />

      <Label
        htmlFor="telefone">
        Telefone
      </Label>
      <InputForm
        type="text"
        id="phone"
        placeholder="Informe seu telefone"
        {...register("phone")}
      />

      <ErrorMessage message={errors?.phone?.message} />

      <Label htmlFor="password">Senha</Label>
      <InputForm
        type="password"
        id="password"
        placeholder="Informe sua Senha"
        {...register("password")}
      />

      <ErrorMessage message={errors?.password?.message} />

      <Label htmlFor="confirmPassword">Confirmar senha</Label>
      <InputForm
        type="password"
        id="confirmPassword"
        placeholder="Confirme sua Senha"
        {...register("confirmPassword")}
      />

      <ErrorMessage message={errors?.confirmPassword?.message} />

      <button
        type="submit"
        disabled={isSubmitting}
        className="
        text-white mt-2.5 p-2 bg-gray-800 rounded-lg cursor-pointer
          transition-all duration-300 ease-in-out
        hover:bg-gray-700
          disabled:opacity-50
        disabled:hover:bg-gray-800
        ">
          Cadastre-se
      </button>
    </form>
  );
};