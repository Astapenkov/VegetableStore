import { Shop } from "../icon/Shop";
import styles from "./Logo.module.scss";
import { Flex } from "@mantine/core";

export function Logo() {
  return (
    <Flex
      mih={50}
      gap="md"
      justify="flex-start"
      align="center"
      direction="row"
      wrap="nowrap"
    >
      <h1 className={styles.title}>Vegetable</h1>
      <Shop />
    </Flex>
  );
}
