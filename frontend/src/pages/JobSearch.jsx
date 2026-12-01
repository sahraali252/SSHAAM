import { useCallback, useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import "./JobSearch.css";
import { parseApiDate } from "../utils/dates";
import { getExternalJobUrl } from "../utils/shareJob";
import ShareJobButton from "../components/ShareJobButton";
import AiJobMatches from "../components/AiJobMatches";
import AlreadyApplied from "../components/AlreadyApplied";
import useAppliedJobs from "../hooks/useAppliedJobs";
import { getApplicationJobId } from "../utils/applications";

// Recruiter postings use the same shape as external jobs in the list and details view.
const toDirectJob = (posting) => ({
  ...posting,
  direct: true,
  guid: posting.id,
  companyName: posting.company_name,
  employmentType: posting.employment_type,
  locationRestrictions: [posting.location],
  excerpt: posting.description,
});

function JobSearch() {
  // Store job search results
  const [jobs, setJobs] = useState([]);
  const [postings, setPostings] = useState([]);
  const [postingsLoading, setPostingsLoading] = useState(true);
  const [postingsError, setPostingsError] = useState("");
  const [jobsError, setJobsError] = useState("");
  const [filters, setFilters] = useState({
    keyword: "",
    location: "",
    category: "",
  });

  // Store search filters
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");

  // Store loading state and selected job
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);

  // Navigate between pages
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Applied job ids -> status, so Apply buttons become "Already applied"
  const appliedJobs = useAppliedJobs();

  // Fetch available jobs from the backend using submitted filters
  const fetchJobs = useCallback(async (submittedFilters, signal) => {
    try {
      const params = new URLSearchParams();

      if (submittedFilters.keyword) {
        params.append("keyword", submittedFilters.keyword);
      }

      if (submittedFilters.location) {
        params.append("location", submittedFilters.location);
      }

      if (submittedFilters.category) {
        params.append("category", submittedFilters.category);
      }

      const response = await fetch(
        `http://127.0.0.1:8000/jobs/?${params.toString()}`,
        { signal }
      );

      if (!response.ok) {
        throw new Error("Unable to fetch jobs");
      }

      const data = await response.json();

      if (!signal.aborted) {
        setJobs(data.jobs || []);
      }
    } catch (error) {
      if (!signal.aborted) {
        console.error("Unable to load jobs:", error);
        setJobs([]);
        setJobsError(
          "External listings are temporarily unavailable. You can still browse direct postings."
        );
      }
    } finally {
      if (!signal.aborted) {
        setLoading(false);
      }
    }
  }, []);

  // Load external jobs when submitted filters change
  useEffect(() => {
    const controller = new AbortController();

    fetchJobs(filters, controller.signal);

    return () => controller.abort();
  }, [filters, fetchJobs]);

  // Load direct recruiter postings when the page opens
  useEffect(() => {
    const controller = new AbortController();

    const loadPostings = async () => {
      try {
        const response = await fetch(
          "http://127.0.0.1:8000/job-postings/",
          { signal: controller.signal }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.detail || "Unable to load direct postings."
          );
        }

        if (!controller.signal.aborted) {
          setPostings(data);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setPostingsError(
            "Direct postings are temporarily unavailable. You can still browse external listings."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setPostingsLoading(false);
        }
      }
    };

    loadPostings();

    return () => controller.abort();
  }, []);

  // Direct postings use the same submitted filters as the external search.
  // Their API has no category field, so employment type is searchable here.
  const directJobs = postings
    .filter(
      (posting) =>
        `${posting.title} ${posting.company_name} ${posting.description}`
          .toLowerCase()
          .includes(filters.keyword.trim().toLowerCase()) &&
        (posting.location || "")
          .toLowerCase()
          .includes(filters.location.trim().toLowerCase()) &&
        `${posting.employment_type} ${posting.title} ${posting.description}`
          .toLowerCase()
          .includes(filters.category.trim().toLowerCase())
    )
    .map(toDirectJob);

  const visibleJobs = [...jobs, ...directJobs];

  // US-17: a shared link (/jobs?posting=<id>) opens that recruiter posting's details.
  // It is looked up in the active postings already loaded; no extra API call.
  const sharedPostingId = searchParams.get("posting");

  const sharedPosting =
    sharedPostingId && !postingsLoading
      ? postings.find(
          (posting) => String(posting.id) === sharedPostingId
        )
      : undefined;

  const sharedJobMissing =
    Boolean(sharedPostingId) &&
    !postingsLoading &&
    !postingsError &&
    !sharedPosting;

  const detailJob =
    selectedJob ||
    (sharedPosting ? toDirectJob(sharedPosting) : null);

  const closeDetails = () => {
    setSelectedJob(null);

    if (sharedPostingId) {
      setSearchParams({}, { replace: true });
    }
  };

  // Handle job search
  const handleSearch = (event) => {
    event.preventDefault();

    setLoading(true);
    setJobsError("");

    setFilters({
      keyword,
      location,
      category,
    });
  };

  // Format job location
  const formatLocation = (job) => {
    const locations = job.locationRestrictions;

    if (!locations || locations.length === 0) {
      return "Remote";
    }

    if (locations.length > 3) {
      return `Remote — ${locations.length} eligible countries`;
    }

    return locations.join(", ");
  };

  // US-17: recruiter postings share their /jobs?posting=<id> link; external
  // Himalayas jobs share their own himalayas.app page, or no button without one.
  const renderShareButton = (job) => {
    if (job.direct) {
      return <ShareJobButton posting={job} />;
    }

    const externalUrl = getExternalJobUrl(job);

    if (!externalUrl) return null;

    return (
      <ShareJobButton
        posting={{
          id: job.guid,
          title: job.title,
          company_name: job.companyName,
          location: formatLocation(job),
        }}
        url={externalUrl}
      />
    );
  };

  // Display details of the selected job
  if (detailJob) {
    return (
      <div className="job-search-page">
        <div className="job-details">

          {/* Return to job search results */}
          <button
            className="back-button"
            onClick={closeDetails}
          >
            ← Back to jobs
          </button>

          <h1>{detailJob.title}</h1>

          <h2>{detailJob.companyName}</h2>

          <p>
            <strong>Employment Type:</strong>{" "}
            {detailJob.employmentType || "Not specified"}
          </p>

          <p>
            <strong>Location:</strong>{" "}
            {formatLocation(detailJob)}
          </p>

          {detailJob.categories?.length > 0 && (
            <p>
              <strong>Category:</strong>{" "}
              {detailJob.categories.slice(0, 3).join(", ")}
            </p>
          )}

          <hr />

          {/* Job description */}
          {detailJob.direct ? (
            <div className="direct-job-description">
              {detailJob.description}
            </div>
          ) : (
            <div
              dangerouslySetInnerHTML={{
                __html: detailJob.description,
              }}
            />
          )}

          {detailJob.deadline && (
            <p>
              <strong>Deadline:</strong>{" "}
              {parseApiDate(
                detailJob.deadline
              )?.toLocaleString()}
            </p>
          )}

          <div className="job-detail-actions">

            {/* Navigate to internal Job Application page, unless already applied */}
            {appliedJobs.has(getApplicationJobId(detailJob)) ? (
              <AlreadyApplied
                status={appliedJobs.get(
                  getApplicationJobId(detailJob)
                )}
              />
            ) : (
              <button
                type="button"
                className="apply-button"
                onClick={() =>
                  navigate("/apply", {
                    state: {
                      job: {
                        id: getApplicationJobId(detailJob),
                        title: detailJob.title,
                        company: detailJob.companyName,
                        location: formatLocation(detailJob),
                        type:
                          detailJob.employmentType ||
                          "Not specified",
                        description:
                          detailJob.excerpt ||
                          "No description available.",
                      },
                    },
                  })
                }
              >
                Apply for this job
              </button>
            )}

            {renderShareButton(detailJob)}
          </div>
        </div>
      </div>
    );
  }

  // Display job search page
  return (
    <div className="job-search-page">
      <div className="job-search-container">

        <div className="job-search-header">
          <p className="eyebrow">YOUR NEXT CHAPTER</p>

          <h1>Find Your Next Opportunity</h1>

          <p>
            Direct connections. More possibilities. Find your
            next role in one place.
          </p>
        </div>

        {/* US-16: AI match scores for active CareerConnect postings */}
        <AiJobMatches appliedJobs={appliedJobs} />

        {/* Job search form */}
        <form
          className="search-form"
          onSubmit={handleSearch}
        >
          <input
            aria-label="Job title or keyword"
            type="text"
            placeholder="Job title or keyword"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />

          <input
            aria-label="Location"
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          <input
            aria-label="Category"
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />

          <button
            className="search-button"
            type="submit"
          >
            Search
          </button>
        </form>

        {/* Loading message */}
        {loading && <p>Loading jobs...</p>}

        {postingsLoading && (
          <p role="status">Loading direct postings...</p>
        )}

        {jobsError && (
          <p role="alert">{jobsError}</p>
        )}

        {postingsError && (
          <p role="alert">{postingsError}</p>
        )}

        {sharedJobMissing && (
          <p
            className="shared-job-missing"
            role="alert"
          >
            This job is no longer available.
          </p>
        )}

        {/* Number of search results */}
        {!loading && !postingsLoading && (
          <p className="results-count">
            {visibleJobs.length}{" "}
            {visibleJobs.length === 1 ? "job" : "jobs"} found
          </p>
        )}

        {/* Display available jobs */}
        <div className="job-list">
          {visibleJobs.map((job) => (
            <div
              className="job-card"
              key={`${job.direct ? "direct" : "external"}-${job.guid}`}
            >
              <span
                className={`job-source ${
                  job.direct ? "job-source-direct" : ""
                }`}
              >
                {job.direct
                  ? "CareerConnect / Direct posting"
                  : "Himalayas / External listing"}
              </span>

              <h2>{job.title}</h2>

              <p className="job-company">
                {job.companyName}
              </p>

              <p className="job-location">
                {formatLocation(job)}
              </p>

              {job.employmentType && (
                <p className="job-location">
                  {job.employmentType}
                </p>
              )}

              {job.deadline && (
                <p className="job-location">
                  Deadline:{" "}
                  {parseApiDate(
                    job.deadline
                  )?.toLocaleString()}
                </p>
              )}

              <p className="job-description">
                {job.excerpt ||
                  "No description available."}
              </p>

              <div className="job-card-actions">
                <button
                  className="job-details-button"
                  onClick={() => setSelectedJob(job)}
                >
                  View Details
                </button>

                {renderShareButton(job)}
              </div>
            </div>
          ))}
        </div>

        {/* No results message */}
        {!loading &&
          !postingsLoading &&
          !jobsError &&
          !postingsError &&
          visibleJobs.length === 0 && (
            <p>
              No jobs found. Try changing your search.
            </p>
          )}
      </div>
    </div>
  );
}

export default JobSearch;
