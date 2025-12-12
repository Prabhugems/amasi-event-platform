import { NextRequest, NextResponse } from "next/server";

// Force dynamic rendering
export const dynamic = 'force-dynamic';

// Airtable configuration
const AIRTABLE_API_KEY = process.env.AIRTABLE_API_KEY;
const AIRTABLE_BASE_ID = process.env.AIRTABLE_BASE_ID;
const TABLE_NAME = "Convocation_Master";

interface SubmitData {
  record_id: string;
  convocation_number: string;
  name_on_certificate: string;
  flat_door_block?: string;
  area_locality?: string;
  road_street?: string;
  city?: string;
  state?: string;
  pincode?: string;
  phone?: string;
  attending: boolean;
}

async function updateAirtableRecord(recordId: string, fields: Record<string, any>) {
  if (!AIRTABLE_API_KEY) {
    throw new Error("Airtable API key not configured");
  }

  const url = `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${encodeURIComponent(TABLE_NAME)}/${recordId}`;

  const response = await fetch(url, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${AIRTABLE_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ fields }),
  });

  if (!response.ok) {
    const error = await response.json();
    console.error("Airtable update error:", error);
    throw new Error(error.error?.message || "Failed to update record");
  }

  return await response.json();
}

function validateData(data: SubmitData): { valid: boolean; error?: string } {
  if (!data.record_id) {
    return { valid: false, error: "Record ID is required" };
  }

  if (!data.convocation_number) {
    return { valid: false, error: "Convocation number is required" };
  }

  if (!data.name_on_certificate?.trim()) {
    return { valid: false, error: "Name on certificate is required" };
  }

  // If not attending, validate address fields
  if (!data.attending) {
    if (!data.flat_door_block?.trim()) {
      return { valid: false, error: "Flat/Door/Block No is required" };
    }
    if (!data.area_locality?.trim()) {
      return { valid: false, error: "Area/Locality is required" };
    }
    if (!data.city?.trim()) {
      return { valid: false, error: "City is required" };
    }
    if (!data.state?.trim()) {
      return { valid: false, error: "State is required" };
    }
    if (!data.pincode?.trim()) {
      return { valid: false, error: "PIN code is required" };
    }
    if (!/^\d{6}$/.test(data.pincode)) {
      return { valid: false, error: "PIN code must be 6 digits" };
    }
    if (!data.phone?.trim()) {
      return { valid: false, error: "Phone number is required" };
    }
    if (!/^\d{10}$/.test(data.phone.replace(/\D/g, ""))) {
      return { valid: false, error: "Phone number must be 10 digits" };
    }
  }

  return { valid: true };
}

export async function POST(request: NextRequest) {
  try {
    const data: SubmitData = await request.json();

    // Validate input data
    const validation = validateData(data);
    if (!validation.valid) {
      return NextResponse.json(
        { error: validation.error },
        { status: 400 }
      );
    }

    // Demo mode - return success without actually updating
    if (!AIRTABLE_API_KEY || !AIRTABLE_BASE_ID) {
      console.log(`Demo mode: Address form submitted for ${data.convocation_number}`);
      return NextResponse.json({
        success: true,
        demoMode: true,
        message: data.attending 
          ? "Demo mode: Your details have been saved. See you at the convocation!"
          : "Demo mode: Your address has been saved. Your certificate will be dispatched soon.",
        record: {
          id: data.record_id,
          convocationNumber: data.convocation_number,
          name: data.name_on_certificate,
          attending: data.attending,
        }
      });
    }

    // Prepare fields to update
    const updateFields: Record<string, any> = {
      "Name": data.name_on_certificate.trim(),
      "Are you available for convocation?": data.attending ? "Yes" : "No",
      "UPDATED TIME": new Date().toISOString(),
    };

    // Add address fields if not attending convocation
    if (!data.attending) {
      updateFields["Flat/Door/Block No"] = data.flat_door_block?.trim() || "";
      updateFields["Area/Locality"] = data.area_locality?.trim() || "";
      updateFields["Road/Street/Lane"] = data.road_street?.trim() || "";
      updateFields["City/District"] = data.city?.trim() || "";
      updateFields["STATE"] = data.state?.trim() || "";
      updateFields["POSTAL/PIN CODE"] = data.pincode?.trim() || "";
      updateFields["MOBILE"] = data.phone?.replace(/\D/g, "") || "";
      updateFields["The Address Shown Above is Correct"] = "Yes";
      updateFields["Send certificate"] = "✅ Yes, we can send the certificate";
      
      // Set dispatch status to Ready if not already dispatched
      updateFields["Dispatch Status"] = "Ready";
    } else {
      // If attending, mark as address confirmed but no dispatch needed
      updateFields["The Address Shown Above is Correct"] = "Yes";
      updateFields["Send certificate"] = "";
      updateFields["UPDATED ARE YOU AVAILABLE"] = "Yes - Will attend convocation";
    }

    // Update record in Airtable
    const result = await updateAirtableRecord(data.record_id, updateFields);

    // Log for audit
    console.log(`Address form submitted: ${data.convocation_number} - ${data.attending ? "Attending" : "Dispatch"}`);

    return NextResponse.json({
      success: true,
      message: data.attending 
        ? "Your details have been saved. See you at the convocation!"
        : "Your address has been saved. Your certificate will be dispatched soon.",
      record: {
        id: result.id,
        convocationNumber: data.convocation_number,
        name: data.name_on_certificate,
        attending: data.attending,
      }
    });

  } catch (error: any) {
    console.error("Address submission error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to submit address. Please try again." },
      { status: 500 }
    );
  }
}
