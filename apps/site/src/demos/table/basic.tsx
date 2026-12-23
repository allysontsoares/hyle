import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const PRODUCTS = [
  { name: "Chair", price: 40 },
  { name: "Desk", price: 80 },
  { name: "Lamp", price: 120 },
];

export default function Example() {
  return (
    <Table variant="outline">
      <TableCaption>Products</TableCaption>
      <TableHead>
        <TableRow>
          <TableHeader>Name</TableHeader>
          <TableHeader>Price</TableHeader>
        </TableRow>
      </TableHead>
      <TableBody>
        {PRODUCTS.map(({ name, price }) => (
          <TableRow key={name}>
            <TableCell>{name}</TableCell>
            <TableCell>{price}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell>Total</TableCell>
          <TableCell>240</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}
