import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import ProspectIqCaseStudyPage from "./ProspectIqCaseStudyPage";
import { PROSPECTIQ_LIVE_URL, PROSPECT_IQ_CASE_STUDY_COPY } from "../lib/prospectIqCaseStudyContent";

describe("ProspectIqCaseStudyPage", () => {
  it("follows the demo text arrangement with ProspectIQ live prototype data", () => {
    render(
      <MemoryRouter>
        <ProspectIqCaseStudyPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { level: 1, name: "Prospect scoring, explained—not decided." })).toBeInTheDocument();
    expect(screen.getByText(PROSPECT_IQ_CASE_STUDY_COPY.subtitle)).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /View live product/i })[0]).toHaveAttribute("href", PROSPECTIQ_LIVE_URL);
    expect(screen.getByRole("heading", { name: "The problem worth solving" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Solution" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "USP of the project" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Engineering behind the experience" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "The impact we created" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Live demo" })).toBeInTheDocument();
  });
});
