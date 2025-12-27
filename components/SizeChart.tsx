import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export default function SizeChart() {
  const sizes = [
    { size: "S", width: "58cm", length: "70cm" },
    { size: "M", width: "62cm", length: "72cm" },
    { size: "L", width: "66cm", length: "74cm" },
    { size: "XL", width: "70cm", length: "76cm" },
  ]

  return (
    <div className="mt-6">
      <div className="border border-gray-200">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-gray-200">
              <TableHead className="text-sm font-semibold text-black">Size</TableHead>
              <TableHead className="text-sm font-semibold text-black">Width</TableHead>
              <TableHead className="text-sm font-semibold text-black">Length</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sizes.map((item) => (
              <TableRow key={item.size} className="border-b border-gray-200">
                <TableCell className="font-medium text-sm text-black">
                  {item.size}
                </TableCell>
                <TableCell className="text-sm text-gray-700">{item.width}</TableCell>
                <TableCell className="text-sm text-gray-700">{item.length}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

