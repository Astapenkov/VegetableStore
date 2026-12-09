import { Grid, Title } from "@mantine/core";
import { VegetablesCard } from "../../vegetables/VegetablesCard";
import { LoadingVegetables } from "../../vegetables/LoadingVegetables";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { useEffect } from "react";
import { fetchVegetables } from "../../store/slices/vegetablesSlice";

export function VegetablesRender() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchVegetables());
  }, [dispatch]);

  const { vegetables, loading } = useAppSelector((state) => state.vegetables);
  return (
    <>
      <Title m="auto" maw={1440} pl={80} pt={60} pb={49} order={1}>
        Catalog
      </Title>
      <Grid
        pb={40}
        m="auto"
        maw={1440}
        align="center"
        pr={80}
        pl={80}
        gap="md"
        rowGap="lg"
        columnGap="24"
      >
        {loading
          ? Array.from({ length: 30 }).map((_, index) => (
              <Grid.Col key={index} span={{ base: 12, sm: 6, md: 4, lg: 3 }}>
                <LoadingVegetables />
              </Grid.Col>
            ))
          : vegetables.map((vegetable) => (
              <Grid.Col
                key={vegetable.id}
                span={{ base: 12, sm: 6, md: 4, lg: 3 }}
              >
                <VegetablesCard {...vegetable} />
              </Grid.Col>
            ))}
      </Grid>
    </>
  );
}
