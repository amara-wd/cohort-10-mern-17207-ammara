import { render, screen, fireEvent, waitFor, act } from "@testing-library/react";
import Dashboard from "../pages/Dashboard";
import { useAuth } from "../context/AuthContext";
import noteService from "../services/noteService";

jest.mock("../context/AuthContext", () => ({
  useAuth: jest.fn(),
}));

jest.mock("../services/noteService", () => ({
  __esModule: true,
  default: {
    getNotes: jest.fn(),
    createNote: jest.fn(),
    updateNote: jest.fn(),
    deleteNote: jest.fn(),
  },
}));

jest.mock("../components/RichTextEditor", () => ({
  __esModule: true,
  default: ({
    content,
    onChange,
  }: {
    content: string;
    onChange: (value: string) => void;
  }) => (
    <textarea
      aria-label="Note content"
      value={content}
      onChange={(event) => onChange(event.target.value)}
    />
  ),
}));

describe("Dashboard Tests", () => {
  const mockLogout = jest.fn();

  const sampleNotes = [
    {
      _id: "note1",
      title: "First Test Note",
      content: "<p>This is my first note.</p>",
      updatedAt: "2026-12-01T10:00:00.000Z",
    },
    {
      _id: "note2",
      title: "Second Test Note",
      content: "<p>This is my second note.</p>",
      updatedAt: "2026-12-01T11:00:00.000Z",
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();

    (useAuth as jest.Mock).mockReturnValue({
      user: {
        name: "Test User",
        email: "test@example.com",
      },
      logout: mockLogout,
    });

    (noteService.getNotes as jest.Mock).mockResolvedValue(sampleNotes);
    (noteService.createNote as jest.Mock).mockResolvedValue({});
    (noteService.updateNote as jest.Mock).mockResolvedValue({});
    (noteService.deleteNote as jest.Mock).mockResolvedValue({});

    window.scrollTo = jest.fn();
    window.confirm = jest.fn().mockReturnValue(true);
  });
const renderDashboard = async () => {
  await act(async () => {
    render(<Dashboard />);
    await Promise.resolve();
  });
};
  it("should display the dashboard heading", async () => {
    await renderDashboard();

    expect(
      screen.getByRole("heading", { name: /my notes/i })
    ).toBeInTheDocument();
  });

  it("should load and display the user's notes", async () => {
    await renderDashboard();

    expect(await screen.findByText("First Test Note")).toBeInTheDocument();
    expect(screen.getByText("Second Test Note")).toBeInTheDocument();

    expect(noteService.getNotes).toHaveBeenCalled();
  });

  it("should display the user's profile information", async () => {
    await renderDashboard();

    expect(screen.getByText("Test User")).toBeInTheDocument();
    expect(screen.getByText("test@example.com")).toBeInTheDocument();
  });

  it("should search and filter notes", async () => {
    await renderDashboard();

    await screen.findByText("First Test Note");

    fireEvent.change(screen.getByRole("searchbox"), {
      target: { value: "First" },
    });

    expect(screen.getByText("First Test Note")).toBeInTheDocument();
    expect(screen.queryByText("Second Test Note")).not.toBeInTheDocument();
  });

  it("should create a new note", async () => {
    await renderDashboard();

    await screen.findByText("First Test Note");

    fireEvent.change(
      screen.getByPlaceholderText("Give your note a title..."),
      { target: { value: "New Test Note" } }
    );

    fireEvent.change(screen.getByLabelText("Note content"), {
      target: { value: "This is a newly created note." },
    });

    fireEvent.click(screen.getByRole("button", { name: "Save note" }));

    await waitFor(() => {
      expect(noteService.createNote).toHaveBeenCalledWith({
        title: "New Test Note",
        content: "This is a newly created note.",
      });
    });
  });

  it("should allow editing an existing note", async () => {
    await renderDashboard();

    await screen.findByText("First Test Note");

    const editButtons = screen.getAllByRole("button", { name: "Edit" });
    fireEvent.click(editButtons[0]);

    expect(
      screen.getByRole("heading", { name: "Update your note" })
    ).toBeInTheDocument();

    fireEvent.change(
      screen.getByPlaceholderText("Give your note a title..."),
      { target: { value: "Updated Note Title" } }
    );

    fireEvent.click(screen.getByRole("button", { name: "Update note" }));

    await waitFor(() => {
      expect(noteService.updateNote).toHaveBeenCalledWith("note1", {
        title: "Updated Note Title",
        content: "<p>This is my first note.</p>",
      });
    });
  });

  it("should delete a note after confirmation", async () => {
    await renderDashboard();

    await screen.findByText("First Test Note");

    const deleteButtons = screen.getAllByRole("button", { name: "Delete" });
    fireEvent.click(deleteButtons[0]);

    expect(window.confirm).toHaveBeenCalled();

    await waitFor(() => {
      expect(noteService.deleteNote).toHaveBeenCalledWith("note1");
    });
  });

  it("should call logout when the user clicks Log out", async () => {
    await renderDashboard();

    fireEvent.click(screen.getByRole("button", { name: "Log out" }));

    expect(mockLogout).toHaveBeenCalled();
  });
});