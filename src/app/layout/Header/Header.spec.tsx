import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MantineProvider } from "@mantine/core";
import { Header } from "./Header";
import { BasketProvider } from "../../../features/basket/model/context/BasketContext";

describe("Header", () => {
  it("Display check", () => {
    render(
      <MantineProvider>
        <BasketProvider>
          <Header />
        </BasketProvider>
      </MantineProvider>,
    );

    expect(screen.getByRole("banner")).toBeInTheDocument();
  });

  it("Display of the name", () => {
    expect(screen.getByText("Vegetable")).toBeInTheDocument();
  });

  it("Display of the logo", () => {
    expect(screen.getByRole("img", { name: "logoShop" })).toBeInTheDocument();
  });
});
