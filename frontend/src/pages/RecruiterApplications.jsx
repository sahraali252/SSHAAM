import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./RecruiterApplications.css";

const API_URL = "http://127.0.0.1:8000";

const statuses = [
  "Applied",
  "Under Review",
  "Interview",
  "Offered",
  "Rejected",
];

function RecruiterApplications() {
  const navigate = useNavigate();
  const token = localStorage.getItem("access_token");
  const userRole = localStorage.getItem("user_role");

  const [postings, setPostings] = useState([]);
  const [selectedPosting, setSelectedPosting] = useState("");
  const [applications, setApplications] = useState([]);

  const [statusFilter, setStatusFilter] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [appliedFilters, setAppliedFilters] = useState({
    status: "",
    start: "",
    end: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    if (userRole !== "recruiter") {
      navigate("/dashboard");
      return;
    }

    const loadPostings = async () => {
      try {
        const response = await fetch(
          `${API_URL}/recruiter/job-postings/?include_archived=true`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.detail || "Unable to load
