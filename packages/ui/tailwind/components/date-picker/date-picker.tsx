"use client";

/**
 * Date picker on `@kenos-ui/react-datepicker`, styled after Park UI. Parts for free composition,
 * plus `DatePicker`: label, input(s), trigger and a popover calendar with day, month and year views.
 */
import {
  DatePicker as Kenos,
  type DatePickerRootProps as KenosRootProps,
} from "@kenos-ui/react-datepicker";
import type { ComponentProps, ReactNode } from "react";

import { cn as cx } from "tailwind-variants";
import { datePickerClasses as classes } from "./date-picker-variants";

export { useDatePickerActions } from "@kenos-ui/react-datepicker";

const Icon = ({ d }: { d: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d={d} />
  </svg>
);
const CalendarIcon = () => (
  <Icon d="M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
);
const ChevronLeft = () => <Icon d="m15 18-6-6 6-6" />;
const ChevronRight = () => <Icon d="m9 18 6-6-6-6" />;

export type DatePickerRootProps = ComponentProps<typeof Kenos.Root> & {
  className?: string | undefined;
};

/** Kenos' root plus Park's root box (column, accent palette). */
export function DatePickerRoot({ className, children, ...props }: DatePickerRootProps) {
  return (
    <Kenos.Root {...props}>
      <div className={cx(classes.root, className)}>{children}</div>
    </Kenos.Root>
  );
}

export function DatePickerLabel({ className, ...props }: ComponentProps<typeof Kenos.Label>) {
  return <Kenos.Label className={cx(classes.label, className)} {...props} />;
}

export function DatePickerControl({ className, ...props }: ComponentProps<"div">) {
  return <div className={cx(classes.control, className)} {...props} />;
}

export function DatePickerInput({ className, ...props }: ComponentProps<typeof Kenos.Input>) {
  return <Kenos.Input className={cx(classes.input, className)} {...props} />;
}

export function DatePickerTrigger({
  className,
  children,
  ...props
}: ComponentProps<typeof Kenos.Trigger>) {
  return (
    <Kenos.Trigger className={cx(classes.trigger, className)} {...props}>
      {children ?? <CalendarIcon />}
    </Kenos.Trigger>
  );
}

/** The popover: Kenos' floating element (positioned) around Park's box (`className` goes here). */
export function DatePickerContent({
  className,
  children,
  portal = true,
  sideOffset = 4,
  align = "start",
  ...props
}: ComponentProps<typeof Kenos.Content>) {
  return (
    <Kenos.Content
      className={classes.positioner}
      portal={portal}
      sideOffset={sideOffset}
      align={align}
      {...props}
    >
      <div className={cx(classes.content, className)}>{children}</div>
    </Kenos.Content>
  );
}

export function DatePickerViewControl({
  className,
  ...props
}: ComponentProps<typeof Kenos.ViewControl>) {
  return <Kenos.ViewControl className={cx(classes.viewControl, className)} {...props} />;
}

export function DatePickerPrevTrigger({
  className,
  children,
  ...props
}: ComponentProps<typeof Kenos.PrevTrigger>) {
  return (
    <Kenos.PrevTrigger className={cx(classes.navTrigger, className)} {...props}>
      {children ?? <ChevronLeft />}
    </Kenos.PrevTrigger>
  );
}

export function DatePickerNextTrigger({
  className,
  children,
  ...props
}: ComponentProps<typeof Kenos.NextTrigger>) {
  return (
    <Kenos.NextTrigger className={cx(classes.navTrigger, className)} {...props}>
      {children ?? <ChevronRight />}
    </Kenos.NextTrigger>
  );
}

export function DatePickerViewTrigger({
  className,
  ...props
}: ComponentProps<typeof Kenos.ViewTrigger>) {
  return <Kenos.ViewTrigger className={cx(classes.viewTrigger, className)} {...props} />;
}

/** One view (`day`, `month` or `year`), rendered only while it is active. */
export function DatePickerView({
  view,
  className,
  children,
}: ComponentProps<typeof Kenos.View> & { className?: string }) {
  return (
    <Kenos.View view={view}>
      <div className={cx(classes.view, className)}>{children}</div>
    </Kenos.View>
  );
}

/** Previous, current period (switches view) and next. */
export function DatePickerHeader() {
  return (
    <DatePickerViewControl>
      <DatePickerPrevTrigger />
      <DatePickerViewTrigger />
      <DatePickerNextTrigger />
    </DatePickerViewControl>
  );
}

export function DatePickerDay({ date, className }: { date: Date; className?: string }) {
  return (
    <Kenos.Day date={date} className={cx(classes.tableCell, className)}>
      {(day) => (
        <span
          className={classes.tableCellTrigger}
          data-selected={day.isSelected || undefined}
          data-in-range={day.isInRange || undefined}
          data-today={day.isToday || undefined}
          data-disabled={day.isDisabled || day.isUnavailable || undefined}
          data-outside-month={!day.isCurrentMonth || undefined}
        >
          {day.date.getDate()}
        </span>
      )}
    </Kenos.Day>
  );
}

export function DatePickerDayTable({ className }: { className?: string }) {
  return (
    <Kenos.Grid
      className={cx(classes.table, className)}
      header={<Kenos.WeekDays format="narrow" className={classes.tableHeaderRow} />}
    >
      {({ weeks }) =>
        weeks.map((week) => (
          <tr key={week[0]?.toISOString()}>
            {week.map((date) => (
              <DatePickerDay key={date.toISOString()} date={date} />
            ))}
          </tr>
        ))
      }
    </Kenos.Grid>
  );
}

export function DatePickerMonthTable({ className }: { className?: string }) {
  return (
    <Kenos.MonthGrid>
      {({ months }) => (
        <div className={cx(classes.cellGrid, className)}>
          {months.map((month) => (
            <Kenos.MonthCell
              key={month.value}
              value={month.value}
              disabled={month.isDisabled}
              aria-label={month.label}
              className={classes.cellTrigger}
            >
              {month.shortLabel}
            </Kenos.MonthCell>
          ))}
        </div>
      )}
    </Kenos.MonthGrid>
  );
}

export function DatePickerYearTable({ className }: { className?: string }) {
  return (
    <Kenos.YearGrid>
      {({ years }) => (
        <div className={cx(classes.cellGrid, className)}>
          {years.map((year) => (
            <Kenos.YearCell
              key={year.value}
              value={year.value}
              disabled={year.isDisabled}
              className={classes.cellTrigger}
            >
              {year.value}
            </Kenos.YearCell>
          ))}
        </div>
      )}
    </Kenos.YearGrid>
  );
}

/** The three views with their headers: what goes inside `DatePickerContent`. */
export function DatePickerCalendar() {
  return (
    <>
      <DatePickerView view="day">
        <DatePickerHeader />
        <DatePickerDayTable />
      </DatePickerView>
      <DatePickerView view="month">
        <DatePickerHeader />
        <DatePickerMonthTable />
      </DatePickerView>
      <DatePickerView view="year">
        <DatePickerHeader />
        <DatePickerYearTable />
      </DatePickerView>
    </>
  );
}

export type DatePickerProps = KenosRootProps & {
  label?: ReactNode;
  className?: string | undefined;
  /** Props for the popover (side, align, portal…). */
  contentProps?: ComponentProps<typeof Kenos.Content>;
};

/** Label, input (two in range mode), trigger and the popover calendar. */
export function DatePicker({ label, className, contentProps, ...props }: DatePickerProps) {
  return (
    <DatePickerRoot className={className} {...props}>
      {label ? <DatePickerLabel>{label}</DatePickerLabel> : null}
      <DatePickerControl>
        {props.mode === "range" ? (
          <>
            <DatePickerInput index={0} />
            <DatePickerInput index={1} />
          </>
        ) : (
          <DatePickerInput />
        )}
        <DatePickerTrigger />
      </DatePickerControl>
      <DatePickerContent {...contentProps}>
        <DatePickerCalendar />
      </DatePickerContent>
      <Kenos.HiddenInput />
    </DatePickerRoot>
  );
}
