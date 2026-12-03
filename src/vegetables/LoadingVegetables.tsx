import { Card } from "@mantine/core";
import { LoadingIcon } from "../shared/icon/LoadingIcon";

export function LoadingVegetables() {
  return (
    <Card w={302} h={414} radius={24} p={16} shadow="none" withBorder>
      <Card.Section
        h={276}
        w={276}
        m="auto"
        display="flex"
        style={{
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <LoadingIcon />
      </Card.Section>
    </Card>
  );
}
