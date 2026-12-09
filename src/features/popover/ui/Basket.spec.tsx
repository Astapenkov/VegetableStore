import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MantineProvider } from "@mantine/core";

import { Basket } from "./Basket";
import { Provider } from "react-redux";
import { store } from "../../../store/store";

describe("Basket", () => {
  it("opens basket after clicking the button", async () => {
    const user = userEvent.setup();

    render(
      <Provider store={store}>
        <MantineProvider>
          <Basket />
        </MantineProvider>
      </Provider>,
    );

    const button = screen.getByRole("button", {
      name: /open basket/i,
    });

    expect(button).toHaveAttribute("aria-expanded", "false");

    await user.click(button);

    expect(button).toHaveAttribute("aria-expanded", "true");
  });
});
