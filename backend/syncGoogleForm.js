const mongoose = require("mongoose");
const { GoogleSpreadsheet } = require("google-spreadsheet");
const Faculty = require("./models/Faculty");
const creds = require("./credentials.json"); // Google API creds

// 🔹 Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/collegeportal", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected"))
.catch((err) => console.error("❌ MongoDB error:", err));

// 🔹 Google Form -> Spreadsheet ID
const SHEET_ID = "1ghpxXfGL_uwB61dapNQlGxdNj7HladBNYFZknXjOt3Hgy5niRngjJxJQ"; // paste your Sheet ID from URL

async function syncForm() {
  try {
    const doc = new GoogleSpreadsheet(SHEET_ID);
    await doc.useServiceAccountAuth(creds);
    await doc.loadInfo();

    const sheet = doc.sheetsByIndex[0]; // first sheet
    const rows = await sheet.getRows();

    for (let row of rows) {
      const facultyData = {
        name: row["Name of the Faculty Member"],
        email: row["Email"],
        officialEmail: row["Official Email ID"],
        alternateEmail: row["Alternate Email ID"],

        mobile: row["Mobile Number"],
        whatsappMobile: row["WhatsApp Mobile Number"],
        alternateMobile: row["Alternate Mobile Number"],

        aadhaarNumber: row["Aadhaar Number (Enter the Aadhar Number Without space)"],
        frn: row["Faculty Registration Number (FRN)*\nFaculty Registration Number Format: Five digit number derived from the Aadhaar Number"],
        panNumber: row["PAN Number"],
        panUpload: row["Upload scanned copy of the PAN Card\nFile Format - jpg or jpeg"],

        designation: row["Designation\n"],
        department: row["Department\n"],
        collegeName: row["College Name"],
        collegeAddress: row["College Address*"],

        bankAccountNumber: row["Bank A/c Number"],
        bankName: row["Name of the Bank"],
        bankBranch: row["Bank Branch"],
        ifscCode: row["IFSC Code"],

        signature: row["Signature with Name\nFile Format - jpg or jpeg"],
        timestamp: row["Timestamp"],
      };

      // Avoid duplicates (check Aadhaar or email)
      const exists = await Faculty.findOne({ aadhaarNumber: facultyData.aadhaarNumber });
      if (!exists) {
        await new Faculty(facultyData).save();
        console.log("✅ Saved:", facultyData.name);
      }
    }

    console.log("✅ Sync completed!");
  } catch (err) {
    console.error("❌ Error syncing:", err);
  }
}

syncForm();
