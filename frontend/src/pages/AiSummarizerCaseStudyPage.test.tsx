import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import AiSummarizerCaseStudyPage from "./AiSummarizerCaseStudyPage";
import { ROUTES } from "../lib/routes";

describe("AiSummarizerCaseStudyPage", () => {
  it("presents the document proof of concept without a public product", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <AiSummarizerCaseStudyPage />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { level: 1, name: "Turn Complex Documents Into Clear, Actionable Information." }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Important Information Shouldn't Get Lost in Long Documents." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "One Document. A Clearer Understanding." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Making Document Information Easier to Work With." })).toBeInTheDocument();
    expect(screen.getByText(/not a result from a running model/i)).toBeInTheDocument();
    expect(screen.getByText(/4 weeks/i)).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /Execution Strategy/i })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Live Demo/i })).not.toBeInTheDocument();
    expect(screen.queryByText(/OpenAI/i)).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Start a Project With Commiters" })).toHaveAttribute("href", ROUTES.projectReadiness);

    await user.click(screen.getByRole("tab", { name: "Structured output" }));
    expect(screen.getByText(/Supplier · Harbour Stationery/i)).toBeInTheDocument();
  });
});
