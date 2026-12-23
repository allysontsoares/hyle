import { SegmentGroup, SegmentGroupItem } from "@/components/ui/segment-group";

export default function Example() {
  return (
    <SegmentGroup name="period" defaultValue="week" aria-label="Period" orientation="horizontal">
      <SegmentGroupItem value="day">Day</SegmentGroupItem>
      <SegmentGroupItem value="week">Week</SegmentGroupItem>
      <SegmentGroupItem value="month">Month</SegmentGroupItem>
    </SegmentGroup>
  );
}
