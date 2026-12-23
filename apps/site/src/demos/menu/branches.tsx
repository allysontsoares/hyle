import {
  Menu,
  MenuBranch,
  MenuBranchContent,
  MenuBranchTrigger,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "@/components/ui/menu";

export default function Example() {
  return (
    <Menu>
      <MenuTrigger variant="outline">Document</MenuTrigger>
      <MenuContent>
        <MenuItem>Details</MenuItem>
        <MenuBranch>
          <MenuBranchTrigger>Print</MenuBranchTrigger>
          <MenuBranchContent>
            <MenuItem>Full report</MenuItem>
            <MenuItem>Summary</MenuItem>
          </MenuBranchContent>
        </MenuBranch>
        <MenuBranch group defaultOpen>
          <MenuBranchTrigger>Status</MenuBranchTrigger>
          <MenuBranchContent>
            <MenuItem>Pending</MenuItem>
            <MenuItem>Done</MenuItem>
          </MenuBranchContent>
        </MenuBranch>
      </MenuContent>
    </Menu>
  );
}
