"use client";

import { Calendar, DateField, DatePicker, Label } from "@heroui/react";
import { getLocalTimeZone, parseDate, today } from "@internationalized/date";

export function PickDate({
  name,
  defaultValue,
}: {
  name: string;
  defaultValue?: string;
}) {
  const minDate = today(getLocalTimeZone());

  return (
    <DatePicker
      className="flex flex-col gap-1 w-full md:col-span-1"
      name={name}
      defaultValue={defaultValue ? parseDate(defaultValue) : undefined}
    >
      <Label>
        {name.split("_")[0][0].toUpperCase() + name.split("_")[0].slice(1)} Date
      </Label>
      <DateField.Group fullWidth variant="secondary">
        <DateField.Input>
          {(segment) => <DateField.Segment segment={segment} />}
        </DateField.Input>
        <DateField.Suffix>
          <DatePicker.Trigger>
            <DatePicker.TriggerIndicator />
          </DatePicker.Trigger>
        </DateField.Suffix>
      </DateField.Group>
      <DatePicker.Popover>
        <Calendar aria-label="Event date" minValue={minDate}>
          <Calendar.Header>
            <Calendar.YearPickerTrigger>
              <Calendar.YearPickerTriggerHeading />
              <Calendar.YearPickerTriggerIndicator />
            </Calendar.YearPickerTrigger>
            <Calendar.NavButton slot="previous" />
            <Calendar.NavButton slot="next" />
          </Calendar.Header>
          <Calendar.Grid>
            <Calendar.GridHeader>
              {(day) => <Calendar.HeaderCell>{day}</Calendar.HeaderCell>}
            </Calendar.GridHeader>
            <Calendar.GridBody>
              {(date) => <Calendar.Cell date={date} />}
            </Calendar.GridBody>
          </Calendar.Grid>
          <Calendar.YearPickerGrid>
            <Calendar.YearPickerGridBody>
              {({ year }) => <Calendar.YearPickerCell year={year} />}
            </Calendar.YearPickerGridBody>
          </Calendar.YearPickerGrid>
        </Calendar>
      </DatePicker.Popover>
    </DatePicker>
  );
}
