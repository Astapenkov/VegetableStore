import { useState } from "react";
import { Button, Popover, Flex } from "@mantine/core";
import { BasketIcon } from "../../../shared/icon/BasketIcon";
import { CardCount } from "./CardCount";
import { BasketVegetables } from "../../basket/ui/BasketVegetables";

export function Basket() {
  const [opened, setOpened] = useState(false);
  return (
    <Flex align={"center"} pr={20}>
      <Popover position="bottom-end" opened={opened} onChange={setOpened}>
        <Popover.Target>
          <Button
            aria-label="Open basket"
            color="#54B46A"
            onClick={() => setOpened((o) => !o)}
          >
            <Flex align="center" gap={5}>
              <CardCount /> Card <BasketIcon />
            </Flex>
          </Button>
        </Popover.Target>

        <Popover.Dropdown
          style={{
            boxShadow: "0 10px 12px rgba(33, 37, 41, 0.08)",
          }}
        >
          <BasketVegetables />
        </Popover.Dropdown>
      </Popover>
    </Flex>
  );
}
