import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { expect, it, vi } from "vitest";
import JobSearch from "./JobSearch";

vi.mock("../components/AiJobMatches", () => ({
  default: () => null
}));

vi.mock("../hooks/useAppliedJobs", () => ({
  default: () => new Map()
}));

const external = {
  guid: "external-1",
  title: "Remote Developer",
  companyName: "Acme",
  locationRestrictions: ["Canada"],
  employmentType: "Full-time",
  excerpt: "Develop software"
};

const postings = [
  {
    id: "direct-1",
    title: "Backend Engineer",
    company_name: "Local Tech",
    location: "Montreal",
    employment_type: "Full-time",
    description: "Build APIs"
  },
  {
    id: "direct-2",
    title: "Graphic Designer",
    company_name: "Design Studio",
    location: "Toronto",
    employment_type: "Part-time",
    description: "Design graphics"
  }
];

function mockApi({
  jobs = [external],
  direct = postings,
  externalError = false,
  directError = false
} = {}) {
  const fetchMock = vi.fn(async (url) => {
    if (url.includes("/job-postings/")) {
      return new Response(JSON.stringify(direct), {
        status: directError ? 500 : 200
      });
    }

    if (url.includes("/jobs/")) {
      const params = new URL(url).searchParams;
      const filtered = params.toString() ? [] : jobs;

      return new Response(JSON.stringify({ jobs: filtered }), {
        status: externalError ? 500 : 200
      });
    }

    return new Response("{}", { status: 404 });
  });

  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

function renderPage() {
  return render(
    <MemoryRouter>
      <JobSearch />
    </MemoryRouter>
  );
}

async function search(filters) {
  for (const [label, value] of Object.entries(filters)) {
    fireEvent.change(screen.getByLabelText(label), {
      target: { value }
    });
  }

  fireEvent.click(screen.getByRole("button", { name: "Search" }));
}

it("displays external and direct job listings together", async () => {
  mockApi();
  renderPage();

  expect(await screen.findByText("3 jobs found")).toBeTruthy();
  expect(screen.getByText("Remote Developer")).toBeTruthy();
  expect(screen.getByText("Backend Engineer")).toBeTruthy();
  expect(screen.getByText("Graphic Designer")).toBeTruthy();
});

it("filters direct postings by keyword", async () => {
  mockApi();
  renderPage();

  await screen.findByText("3 jobs found");
  await search({ "Job title or keyword": "backend" });

  expect(await screen.findByText("1 job found")).toBeTruthy();
  expect(screen.getByText("Backend Engineer")).toBeTruthy();
  expect(screen.queryByText("Graphic Designer")).toBeNull();
});

it("filters locations without case sensitivity", async () => {
  mockApi();
  renderPage();

  await screen.findByText("3 jobs found");
  await search({ Location: "montreal" });

  expect(await screen.findByText("1 job found")).toBeTruthy();
  expect(screen.getByText("Backend Engineer")).toBeTruthy();
});

it("filters direct postings by employment category", async () => {
  mockApi();
  renderPage();

  await screen.findByText("3 jobs found");
  await search({ Category: "Part-time" });

  expect(await screen.findByText("1 job found")).toBeTruthy();
  expect(screen.getByText("Graphic Designer")).toBeTruthy();
});

it("sends all submitted filters to the backend", async () => {
  const api = mockApi();
  renderPage();

  await screen.findByText("3 jobs found");

  await search({
    "Job title or keyword": "Backend",
    Location: "Montreal",
    Category: "Full-time"
  });

  await waitFor(() => {
    const matched = api.mock.calls.some(([url]) => {
      if (!url.includes("/jobs/")) return false;

      const params = new URL(url).searchParams;

      return params.get("keyword") === "Backend" &&
        params.get("location") === "Montreal" &&
        params.get("category") === "Full-time";
    });

    expect(matched).toBe(true);
  });
});

it("shows an empty state when no jobs match", async () => {
  mockApi({ jobs: [], direct: [] });
  renderPage();

  expect(await screen.findByText(
    "No jobs found. Try changing your search."
  )).toBeTruthy();
});

it("keeps direct postings available when external listings fail", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  mockApi({ externalError: true });
  renderPage();

  expect(await screen.findByRole("alert")).toBeTruthy();
  expect(await screen.findByText("Backend Engineer")).toBeTruthy();
  expect(screen.getByRole("alert").textContent)
    .toContain("External listings are temporarily unavailable");
});

it("keeps external listings available when direct postings fail", async () => {
  mockApi({ directError: true });
  renderPage();

  expect(await screen.findByRole("alert")).toBeTruthy();
  expect(await screen.findByText("Remote Developer")).toBeTruthy();
  expect(screen.getByRole("alert").textContent)
    .toContain("Direct postings are temporarily unavailable");
});
