import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import NewsoraCaseStudyPage from "./NewsoraCaseStudyPage";
import { ROUTES } from "../lib/routes";

describe("NewsoraCaseStudyPage", () => {
  it("presents the documented NEWSORA publication without invented stories", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <NewsoraCaseStudyPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { level: 1, name: /Every Story\.\s*Every Perspective\.\s*One Destination\./ })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Making Diverse News Easier to Discover." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "One Destination for Different Stories." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Making Digital News More Accessible and Organised." })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Build Your Digital Platform" })).toHaveAttribute("href", ROUTES.projectReadiness);
    expect(screen.getByText(/does not show captured article pages/i)).toBeInTheDocument();
    expect(screen.getAllByRole("img")).toHaveLength(2);
    expect(screen.getByRole("img", { name: /newsroom composition/i })).toBeInTheDocument();
    expect(screen.queryByText("Politics")).not.toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: "E-Paper" }));
    expect(screen.getByText(/digital newspaper section, beside the latest feed/i)).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: "Article Reading" }));
    expect(screen.getByRole("heading", { level: 3, name: "Article Reading" })).toBeInTheDocument();
  });
});
