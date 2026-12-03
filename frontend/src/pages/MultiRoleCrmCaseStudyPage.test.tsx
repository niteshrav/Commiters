import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import MultiRoleCrmCaseStudyPage from "./MultiRoleCrmCaseStudyPage";
import { MULTI_ROLE_CRM_LIVE_URL } from "../lib/multiRoleCrmCaseStudyContent";
import { ROUTES } from "../lib/routes";

describe("MultiRoleCrmCaseStudyPage", () => {
  it("presents the CRM case study from the live product", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <MultiRoleCrmCaseStudyPage />
      </MemoryRouter>,
    );

    expect(screen.getByTestId("multi-role-crm-case-study-page")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: "Every Customer Conversation, Connected and Understood." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Managing Customer Conversations Shouldn't Be Complicated." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "One Platform for Customers, Teams and AI Assistance." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Better Conversations. More Organised Customer Management." })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "Start a Project With Commiters" })[0]).toHaveAttribute("href", ROUTES.projectReadiness);
    expect(screen.getByRole("link", { name: "Open the live demo" })).toHaveAttribute("href", MULTI_ROLE_CRM_LIVE_URL);
    expect(screen.getByText("PostgreSQL")).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: "Support agent" }));
    expect(screen.getByText(/customer sign-off/i)).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: "AI Chatbot" }));
    expect(screen.getByText(/RAG answers from documents/i)).toBeInTheDocument();
  });
});
