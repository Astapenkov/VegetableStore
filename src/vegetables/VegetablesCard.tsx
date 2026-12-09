import { type Vegetables } from "../shared/api/vegetables/vegetables.type";
import { Card, Image, Text, Button, Group, Flex } from "@mantine/core";
import { BasketIcon } from "../shared/icon/BasketIcon";
import { handleAdd } from "../store/slices/basketSlice";
import { useCount } from "../hooks/useCount";
import { useAppDispatch } from "../store/hooks";

export function VegetablesCard({ id, name, price, image }: Vegetables) {
  const dispatch = useAppDispatch();
  const [title, description] = name.split("-");
  const { count, handleAddCount, handleRemoveCount } = useCount();

  return (
    <Card w={302} h={414} radius={24} p={16} shadow="none" withBorder>
      <Card.Section>
        <Image
          m={12}
          src={image}
          alt={title.trim()}
          h={276}
          w={276}
          fit="contain"
        />
      </Card.Section>

      <Group justify="space-between" mt={16}>
        <Flex align="center" gap={12}>
          <Text size="md" fw={600}>
            {title.trim()}
          </Text>

          {description && (
            <Text size="md" c="dimmed">
              {description.trim()}
            </Text>
          )}
        </Flex>

        <Flex align="center" gap={6}>
          <Button
            onClick={handleRemoveCount}
            variant="light"
            color="gray"
            w={30}
            h={30}
            p={0}
            size="md"
          >
            −
          </Button>

          <Text size="md">{count}</Text>

          <Button
            onClick={handleAddCount}
            variant="light"
            color="gray"
            w={30}
            h={30}
            p={0}
            size="md"
          >
            +
          </Button>
        </Flex>
      </Group>

      <Group justify="space-between" mt="16">
        <Text size="md" fw={600}>
          $ {price}
        </Text>

        <Button
          aria-label="Add card basket"
          onClick={() => dispatch(handleAdd({ id, count }))}
          variant="light"
          color="green"
          size="md"
          rightSection={<BasketIcon />}
        >
          Add to cart
        </Button>
      </Group>
    </Card>
  );
}
