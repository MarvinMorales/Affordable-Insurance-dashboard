import { yupResolver } from "@hookform/resolvers/yup";
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  InputAdornment,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { KeyRound, Lock, Mail } from "lucide-react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import * as yup from "yup";
import useStore from "../../hooks/useStore";
import { root } from "../../routes";
import { loginRequest } from "../../services/authService";

interface LoginFormInputs {
  email: string;
  password: string;
  rememberMe: boolean;
}

const schema = yup
  .object({
    email: yup.string().email("Invalid email").required("This field is required"),
    password: yup
      .string()
      .min(6, "Password should have at leats 6 characters")
      .required("This field is required"),
    rememberMe: yup.boolean().default(false), // Asignamos valor predeterminado de `false`
  })
  .required();

interface LoginFormInputs {
  email: string;
  password: string;
  rememberMe: boolean; // Aseguramos que rememberMe sea un booleano
}

export default function LoginForm() {
  const navigate = useNavigate();
  const { updateGlobalState } = useStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormInputs>({
    resolver: yupResolver(schema),
    defaultValues: {
      rememberMe: false,
    },
  });

  const onSubmit = async (loginPayload: LoginFormInputs) => {
    const { success, error, data } = await loginRequest({
      user: loginPayload.email,
      password: loginPayload.password,
      type: "client_agent"
    });

    if (error && !success) {
      throw new Error(error as string);
    }

    updateGlobalState("isAuthenticated", true);
    updateGlobalState("userData", data);
    navigate(root);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 flex items-center justify-center p-4">
      <Paper
        elevation={6}
        className="p-8 w-full max-w-md backdrop-blur-sm bg-red-500"
      >
        <Box className="flex flex-col items-center gap-4">
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-4 rounded-full shadow-lg">
            <Lock className="w-8 h-8 text-white" />
          </div>

          <Typography
            variant="h4"
            component="h1"
            className="font-bold text-gray-800"
          >
            Bienvenido
          </Typography>
          <Typography variant="body1" className="text-gray-600 text-center">
            Ingresa tus credenciales para acceder a tu cuenta
          </Typography>
        </Box>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
          <TextField
            {...register("email")}
            label="Email"
            variant="outlined"
            fullWidth
            error={!!errors.email}
            helperText={errors.email?.message}
            className="bg-white/50"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Mail className="w-5 h-5 text-gray-500" />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            {...register("password")}
            label="Contraseña"
            type="password"
            variant="outlined"
            fullWidth
            error={!!errors.password}
            helperText={errors.password?.message}
            className="bg-white/50"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <KeyRound className="w-5 h-5 text-gray-500" />
                </InputAdornment>
              ),
            }}
          />

          <div className="flex items-center justify-between">
            <FormControlLabel
              control={<Checkbox {...register("rememberMe")} color="primary" />}
              label="Recordarme"
            />
            <a
              href="#"
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              ¿Olvidaste tu contraseña?
            </a>
          </div>

          <Button
            type="submit"
            variant="contained"
            fullWidth
            size="large"
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-200"
          >
            <p className="py-2">Incian sesion</p>
          </Button>
        </form>
      </Paper>
    </div>
  );
}
