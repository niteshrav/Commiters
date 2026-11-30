import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import NearDropCaseStudyPage from "./NearDropCaseStudyPage";
import { ROUTES } from "../lib/routes";
import { WORK_CASE_STUDY_FINAL_CTA } from "../lib/workCaseStudy";

describe("NearDropCaseStudyPage", () => {
  it("uses the NearDrop demo copy and section arrangement", () => {
    render(
      <MemoryRouter>
        <NearDropCaseStudyPage />
      </MemoryRouter>,
    );

    expect(screen.getByTestId("neardrop-case-study-page")).toHaveClass("work-case-study");
    expect(screen.getByRole("heading", { level: 1, name: "A field product, presented with intent." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Project overview" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "The problem worth solving" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Solution" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "USP of the project" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Engineering behind the experience" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "The impact we created" })).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { name: "Easy discovery" })[0]).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Live demo" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Read the study/i })).toHaveAttribute("href", "#wcs-overview");
    expect(screen.getAllByRole("link", { name: /Start a similar brief/i })[0]).toHaveAttribute("href", ROUTES.contact);
    expect(screen.getByRole("heading", { name: WORK_CASE_STUDY_FINAL_CTA.title })).toBeInTheDocument();
    expect(screen.getByText(/confirmed NearDrop workflow is not published/i)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Choose/i })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Frontend/i }));
    expect(screen.getByRole("button", { name: /Frontend/i })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "View full screen" }));
    expect(screen.getByRole("dialog", { name: "Full screen project view" })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog", { name: "Full screen project view" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "View full screen" }));
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    expect(within(screen.getByTestId("work-case-study-related")).getByRole("link", { name: /BrowseMyVacation/i })).toHaveAttribute(
      "href",
      ROUTES.browseMyVacationCaseStudy,
    );
  });
});
