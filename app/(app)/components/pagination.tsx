"use client";

import { ChevronLeft, ChevronRight } from "@gravity-ui/icons";
import { Button, ButtonGroup } from "@heroui/react";
import { parseAsInteger, useQueryState } from "nuqs";

export function Pagination() {
  const [_, setPage] = useQueryState(
    "page",
    parseAsInteger
      .withOptions({
        shallow: false,
        clearOnDefault: true,
      })
      .withDefault(1),
  );
  return (
    <div className="flex flex-col gap-2 w-full">
      <ButtonGroup variant="tertiary">
        <Button onClick={() => setPage((prev) => (prev > 1 ? prev - 1 : prev))}>
          <ChevronLeft />
          Previous
        </Button>
        <Button onClick={() => setPage((prev) => prev + 1)}>
          <ButtonGroup.Separator />
          Next
          <ChevronRight />
        </Button>
      </ButtonGroup>
    </div>
  );
}
