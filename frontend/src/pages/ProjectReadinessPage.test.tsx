import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";
import { READINESS_STORAGE_KEY } from "../lib/projectReadiness";
import ProjectReadinessPage from "./ProjectReadinessPage";

describe("ProjectReadinessPage", () => {
  beforeEach(() => {
    localStorage.removeItem(READINESS_STORAGE_KEY);
  });

  it("blocks continue until the overview is answered, then moves forward and back", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <ProjectReadinessPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { name: "Is Your Project Ready for Development?" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Continue" }));
    expect(screen.getAllByText("This answer is required.").length).toBeGreaterThan(0);
    expect(screen.getByRole("heading", { name: "Project overview" })).toBeInTheDocument();

    await user.click(screen.getByRole("radio", { name: "Business Website" }));
    await user.type(screen.getByPlaceholderText("Project or product name"), "ClinicSite");
    await user.type(screen.getByPlaceholderText("What should the product do for the people who use it?"), "A clinic website with services and an enquiry form.");
    await user.type(screen.getByPlaceholderText("What is slow, manual, or unreliable today?"), "Patients call for information that should be on the site.");
    await user.click(screen.getByRole("radio", { name: "Healthcare" }));
    await user.click(screen.getByRole("button", { name: "Continue" }));

    expect(screen.getByRole("heading", { name: "Functional requirements" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Back" }));
    expect(screen.getByRole("heading", { name: "Project overview" })).toBeInTheDocument();
    expect(screen.getByDisplayValue("ClinicSite")).toBeInTheDocument();
  });
});
