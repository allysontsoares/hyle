import {
  Popover,
  PopoverCloseTrigger,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

export default function Example() {
  return (
    <Popover>
      <PopoverTrigger variant="outline">Add to favorites</PopoverTrigger>
      <PopoverContent arrow>
        <PopoverTitle>Favorite</PopoverTitle>
        <PopoverDescription>Saved to your list.</PopoverDescription>
        <PopoverCloseTrigger />
      </PopoverContent>
    </Popover>
  );
}
