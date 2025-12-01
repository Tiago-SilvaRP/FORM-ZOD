import "./form.css";
import { z } from "zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const registerUseFormSchema = z.object({
  email: z.email("Preencha o e-mail corretamente!").min(1, "O e-mail é obrigatório!"),
  password: z.string().min(6, "A senha deve ter no mínimo 6 caracteres!"),
  confirmPassword: z.string().min(6, "A confirmação de senha deve ter no mínimo 6 caracteres!"),
}).refine(data => data.password === data.confirmPassword, {    //FEITO O REFINE PARA VERIFICAR SE OS CAMPOS DE SENHA E CONFIRMAÇÃO DE SENHA SÃO IGUAIS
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
    <form className="container" onSubmit={handleSubmit(onSubmit)}>
      <label htmlFor="email">E-mail</label>
      <input
        type="email"
        id="email"
        placeholder="Informe seu email"
        {...register("email")}
      />

      {errors?.email && (
        <p>{errors?.email?.message}</p>
      )}

      <label htmlFor="password">Senha</label>
      <input
        type="password"
        id="password"
        placeholder="Informe sua Senha"
        {...register("password")}
      />

      {errors?.password?.message && (
        <p>{errors?.password?.message}</p>
      )}

      <label htmlFor="confirmPassword">Confirmar senha</label>
      <input
        type="password"
        id="confirmPassword"
        placeholder="Confirme sua Senha"
        {...register("confirmPassword")}
      />

      {errors?.confirmPassword?.message && (
        <p>{errors?.confirmPassword?.message}</p>
      )}

      <button type="submit" disabled={isSubmitting}>Cadastre-se</button>
    </form>
  );
};