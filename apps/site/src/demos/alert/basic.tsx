import {
  Alert,
  AlertContent,
  AlertDescription,
  AlertIcon,
  AlertTitle,
} from "@/components/ui/alert";

export default function Example() {
  return (
    <Alert>
      <AlertIcon />
      <AlertContent>
        <AlertTitle>New version</AlertTitle>
        <AlertDescription>Reload the page to use it.</AlertDescription>
      </AlertContent>
    </Alert>
  );
}
