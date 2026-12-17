import { Person } from "@gravity-ui/icons";
import { Button, ButtonGroup, Popover } from "@heroui/react";
import Signout from "./signout";

export function Account() {
  return (
    <Popover>
      <Button isIconOnly aria-label="User" variant="tertiary">
        <ButtonGroup.Separator />
        <Person />
      </Button>
      <Popover.Content className="max-w-64" placement="bottom right">
        <Popover.Dialog>
          <Popover.Heading>Manage Account</Popover.Heading>
          <Signout />
        </Popover.Dialog>
      </Popover.Content>
    </Popover>
  );
}
