import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MantineProvider } from "@mantine/core";

import { Basket } from "./Basket";
import { BasketProvider } from "../../basket/model/context/BasketContext";

describe("Basket", () => {
  it("opens basket after clicking the button", async () => {
    const user = userEvent.setup();

    render(
      <MantineProvider>
        <BasketProvider>
          <Basket />
        </BasketProvider>
      </MantineProvider>,
    );

    const button = screen.getByRole("button", {
      name: /open basket/i,
    });

    expect(button).toHaveAttribute("aria-expanded", "false");

    await user.click(button);

    expect(button).toHaveAttribute("aria-expanded", "true");
  });
});
