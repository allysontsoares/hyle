import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from "@/components/ui/menu";

export default function Example() {
  return (
    <Menu>
      <MenuTrigger variant="outline">Actions</MenuTrigger>
      <MenuContent>
        <MenuItem>Rename</MenuItem>
        <MenuItem>Duplicate</MenuItem>
        <MenuItem disabled>Archive</MenuItem>
        <MenuSeparator />
        <MenuItem danger>Delete</MenuItem>
      </MenuContent>
    </Menu>
  );
}
