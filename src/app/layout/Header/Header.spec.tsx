import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MantineProvider } from "@mantine/core";
import { Header } from "./Header";
import { Provider } from "react-redux";
import { store } from "../../../store/store";

describe("Header", () => {
  it("Display check", () => {
    render(
      <Provider store={store}>
        <MantineProvider>
          <Header />
        </MantineProvider>
      </Provider>,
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
