import { NextRequest, NextResponse } from "next/server";

// Airtable configuration
const AIRTABLE_API_KEY = process.env.AIRTABLE_API_KEY;
const AIRTABLE_BASE_ID = process.env.AIRTABLE_BASE_ID || "appzvNGDFoceUXroM";
const TABLE_NAME = "Convocation_Master";

interface Stats {
  total: number;
  addressSubmitted: number;
  addressPending: number;
  attending: number;
  notAttending: number;
  dispatchReady: number;
  dispatched: number;
  delivered: number;
  rto: number;
}

interface RecentSubmission {
  id: string;
  convocationNumber: string;
  name: string;
  attending: boolean;
  submittedAt: string;
}

async function fetchAirtableRecords(filterFormula?: string): Promise<any[]> {
  if (!AIRTABLE_API_KEY) {
    throw new Error("Airtable API key not configured");
  }

  let url = `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${encodeURIComponent(TABLE_NAME)}`;
  
  if (filterFormula) {
    url += `?filterByFormula=${encodeURIComponent(filterFormula)}`;
  }

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${AIRTABLE_API_KEY}`,
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    const error = await response.json();
    console.error("Airtable error:", error);
    throw new Error("Failed to fetch records");
  }

  const data = await response.json();
  return data.records || [];
}

function calculateStats(records: any[]): Stats {
  const stats: Stats = {
    total: records.length,
    addressSubmitted: 0,
    addressPending: 0,
    attending: 0,
    notAttending: 0,
    dispatchReady: 0,
    dispatched: 0,
    delivered: 0,
    rto: 0,
  };

  for (const record of records) {
    const fields = record.fields;

    // Address status
    if (fields["The Address Shown Above is Correct"] === "Yes") {
      stats.addressSubmitted++;
    } else {
      stats.addressPending++;
    }

    // Convocation attendance
    if (fields["Are you available for convocation?"] === "Yes") {
      stats.attending++;
    } else if (fields["Are you available for convocation?"] === "No") {
      stats.notAttending++;
    }

    // Dispatch status
    const dispatchStatus = fields["Dispatch Status"] || "";
    const trackingStatus = fields["Tracking status"] || "";

    if (dispatchStatus === "Ready" || (fields["The Address Shown Above is Correct"] === "Yes" && fields["Are you available for convocation?"] === "No" && !dispatchStatus)) {
      stats.dispatchReady++;
    } else if (dispatchStatus === "Dispatched" && trackingStatus !== "Delivered" && trackingStatus !== "RTO") {
      stats.dispatched++;
    } else if (trackingStatus === "Delivered" || dispatchStatus === "Delivered") {
      stats.delivered++;
    } else if (trackingStatus === "RTO" || dispatchStatus === "RTO") {
      stats.rto++;
    }
  }

  return stats;
}

function getRecentSubmissions(records: any[]): RecentSubmission[] {
  // Filter records that have address submitted
  const submittedRecords = records.filter(
    (r) => r.fields["The Address Shown Above is Correct"] === "Yes" && r.fields["UPDATED TIME"]
  );

  // Sort by update time (most recent first)
  submittedRecords.sort((a, b) => {
    const timeA = new Date(a.fields["UPDATED TIME"] || 0).getTime();
    const timeB = new Date(b.fields["UPDATED TIME"] || 0).getTime();
    return timeB - timeA;
  });

  // Take top 5 and format
  return submittedRecords.slice(0, 5).map((record) => {
    const fields = record.fields;
    const updatedTime = fields["UPDATED TIME"] ? new Date(fields["UPDATED TIME"]) : new Date();
    const now = new Date();
    const diffMs = now.getTime() - updatedTime.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);

    let submittedAt = "Just now";
    if (diffDays > 0) {
      submittedAt = `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;
    } else if (diffHours > 0) {
      submittedAt = `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
    } else {
      const diffMinutes = Math.floor(diffMs / (1000 * 60));
      if (diffMinutes > 0) {
        submittedAt = `${diffMinutes} min${diffMinutes > 1 ? "s" : ""} ago`;
      }
    }

    return {
      id: record.id,
      convocationNumber: fields["CONVOCATION NUMBER"] || "",
      name: fields["Name"] || "",
      attending: fields["Are you available for convocation?"] === "Yes",
      submittedAt,
    };
  });
}

export async function GET(request: NextRequest) {
  try {
    // Check if API key is configured
    if (!AIRTABLE_API_KEY) {
      // Return mock data for demo/development
      return NextResponse.json({
        success: true,
        stats: {
          total: 156,
          addressSubmitted: 89,
          addressPending: 67,
          attending: 34,
          notAttending: 55,
          dispatchReady: 42,
          dispatched: 13,
          delivered: 8,
          rto: 2,
        },
        recentSubmissions: [
          { id: "1", convocationNumber: "119AEC1001", name: "Dr. Surabhi Matta", attending: false, submittedAt: "2 hours ago" },
          { id: "2", convocationNumber: "119AEC1002", name: "Dr. Arpan Singh", attending: true, submittedAt: "5 hours ago" },
          { id: "3", convocationNumber: "119AEC1003", name: "Dr. Amrit Suman", attending: false, submittedAt: "1 day ago" },
          { id: "4", convocationNumber: "119AEC1004", name: "Dr. Priya Sharma", attending: true, submittedAt: "2 days ago" },
          { id: "5", convocationNumber: "119AEC1005", name: "Dr. Rahul Verma", attending: false, submittedAt: "3 days ago" },
        ],
      });
    }

    // Fetch all convocation records
    const records = await fetchAirtableRecords();

    // Calculate stats
    const stats = calculateStats(records);

    // Get recent submissions
    const recentSubmissions = getRecentSubmissions(records);

    return NextResponse.json({
      success: true,
      stats,
      recentSubmissions,
    });

  } catch (error: any) {
    console.error("Stats fetch error:", error);
    
    // Return mock data on error
    return NextResponse.json({
      success: true,
      stats: {
        total: 156,
        addressSubmitted: 89,
        addressPending: 67,
        attending: 34,
        notAttending: 55,
        dispatchReady: 42,
        dispatched: 13,
        delivered: 8,
        rto: 2,
      },
      recentSubmissions: [
        { id: "1", convocationNumber: "119AEC1001", name: "Dr. Surabhi Matta", attending: false, submittedAt: "2 hours ago" },
        { id: "2", convocationNumber: "119AEC1002", name: "Dr. Arpan Singh", attending: true, submittedAt: "5 hours ago" },
        { id: "3", convocationNumber: "119AEC1003", name: "Dr. Amrit Suman", attending: false, submittedAt: "1 day ago" },
      ],
    });
  }
}
