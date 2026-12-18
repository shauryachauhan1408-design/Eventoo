import { FolderOpen } from "@gravity-ui/icons";
import { Avatar, Card } from "@heroui/react";

export function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="col-span-12">
      <Card>
        <Card.Header>
          <div className="flex flex-col justify-center items-center">
            <Avatar>
              <Avatar.Fallback>
                <FolderOpen />
              </Avatar.Fallback>
            </Avatar>
            <Card.Title>{title}</Card.Title>
            <Card.Description>{description}</Card.Description>
          </div>
        </Card.Header>
      </Card>
    </div>
  );
}
