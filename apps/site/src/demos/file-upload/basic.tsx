import { FileUpload } from "@/components/ui/file-upload";

export default function Example() {
  return <FileUpload label="Attachments" name="attachments" maxFiles={5} />;
}
