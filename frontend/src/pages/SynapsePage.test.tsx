import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import SynapsePage from "./SynapsePage";
import { ROUTES } from "../lib/routes";
import { SYNAPSE_LIVE_URL } from "../lib/studioProducts";

describe("SynapsePage", () => {
  it("presents the Synapse case study from the public product", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <SynapsePage />
      </MemoryRouter>,
    );

    expect(screen.getByTestId("synapse-case-study-page")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: "Your Entire Business. Connected in One Place." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "When Every Department Uses a Different System, Work Gets Complicated." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Four Connected Areas. One Business System." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Better Visibility Across Everyday Business Operations." })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "Start a Project With Commiters" })[0]).toHaveAttribute("href", ROUTES.projectReadiness);
    expect(screen.getByRole("link", { name: "Open Synapse" })).toHaveAttribute("href", SYNAPSE_LIVE_URL);
    expect(screen.getByText(/does not publish separate views/i)).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: "Money" }));
    expect(screen.getByText(/bank connections/i)).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: "Payroll" }));
    expect(screen.getByText(/No payroll calculation/i)).toBeInTheDocument();
  });
});
