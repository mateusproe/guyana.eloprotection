# Google Sheets Integration Guide (V2)

This guide explains how to connect the Elo Protection website forms to a Google Sheet to automatically receive leads. This new version supports sending leads to two different sheets: **Operacional** (for free tests) and **Franqueado** (for franchise applications).

## Step 1: Create Your Google Sheet

1.  **Open Google Sheets** and create a new spreadsheet.
2.  **Create two sheets** (tabs) at the bottom and name them exactly:
    *   `Operacional`
    *   `Franqueado`
3.  **Set up the columns** in each sheet as follows:

    **In the `Operacional` sheet:**
    `Timestamp | Name | Company | Email | Phone | Country | City | Area | Unit | Source`

    **In the `Franqueado` sheet:**
    `Timestamp | Name | Company | Email | Phone | Country | City | Source`

    **Important:** The column names must be exactly as written above for the script to work correctly.

## Step 2: Create the Google Apps Script

1.  In your Google Sheet, go to **Extensions > Apps Script**.
2.  This will open a new script project. **Delete any existing code** in the `Code.gs` file.
3.  **Copy and paste the entire code** from the block below into the `Code.gs` file:

```javascript
function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var sheetName = data.sheet; // "Operacional" or "Franqueado"
    
    if (!sheetName) {
      throw new Error("Sheet name not specified in the request.");
    }

    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheetName);
    if (!sheet) {
      throw new Error("Sheet '" + sheetName + "' not found.");
    }

    var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    var newRow = headers.map(function(header) {
      return data[header.toLowerCase().replace(/ /g, '')] || ""; // Match keys from form data
    });

    sheet.appendRow(newRow);

    return ContentService.createTextOutput(JSON.stringify({ "result": "success" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ "result": "error", "message": error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

4.  **Save the project**. Give it a name like "Elo Protection Leads" or similar.

## Step 3: Deploy the Script as a Web App

1.  At the top right of the Apps Script editor, click the **Deploy** button and select **New deployment**.
2.  Click the **gear icon** next to "Select type" and choose **Web app**.
3.  In the "Deployment configuration" settings:
    *   **Description:** `Elo Protection Website Leads`
    *   **Execute as:** `Me (your@email.com)`
    *   **Who has access:** `Anyone` (This is important to allow the website to send data)
4.  Click **Deploy**.
5.  **Authorize the script** by granting it permission to access your Google Sheets. You might see a "Google hasn't verified this app" warning. Click **Advanced** and then **Go to (your project name) (unsafe)**.
6.  After authorizing, you will get a **Web app URL**. This is your webhook URL. **Copy this URL**.

## Step 4: Add the Webhook URL to the Website Code

1.  You need to replace the placeholder URL in the form components with your new webhook URL.
2.  The files to edit are:
    *   `/src/components/TestModal.tsx`
    *   `/src/components/FranchiseModal.tsx`
3.  In both files, find this line:

    `const response = await fetch('https://script.google.com/macros/s/AKfycbxYourScriptIdHere/exec', {`

4.  **Replace** `https://script.google.com/macros/s/AKfycbxYourScriptIdHere/exec` with **your copied Web app URL**.

## Step 5: Test the Forms

Once the website is published with the new URL, fill out both the "Schedule Your Free Site Test" and "Become a Franchisee" forms. The data should appear in the correct sheets in your Google Sheet within a few seconds.

That's it! Your website is now fully integrated with Google Sheets.

