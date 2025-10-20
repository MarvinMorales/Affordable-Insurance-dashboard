import CircularProgress, {
  CircularProgressProps,
} from "@mui/material/CircularProgress";

interface ICircularProgressPorps extends CircularProgressProps {}

export default function MMSpinner({ ...props }: ICircularProgressPorps) {
  return <CircularProgress {...props} />;
}
