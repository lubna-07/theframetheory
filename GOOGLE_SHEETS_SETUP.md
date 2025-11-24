# Google Sheets Integration Setup

The contact form in the Frame Theory website is configured to send submissions directly to a Google Sheet. Follow these steps to set up the integration:

## Option 1: Using Google Apps Script (Recommended)

1. **Create a new Google Sheet**
   - Go to [Google Sheets](https://sheets.google.com)
   - Create a new spreadsheet
   - Name it "Frame Theory Contact Submissions"
   - Add the following columns in row 1:
     - A1: "Timestamp"
     - B1: "Name"
     - C1: "Email"
     - D1: "Phone"
     - E1: "Message"
     - F1: "Source"

2. **Set up Google Apps Script**
   - In your Google Sheet, go to "Extensions" > "Apps Script"
   - Replace the default code with the following:

```javascript
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSheet();
    var data = JSON.parse(e.postData.contents);
    
    sheet.appendRow([
      data.timestamp,
      data.name,
      data.email,
      data.phone,
      data.message,
      data.source || 'Frame Theory Website'
    ]);
    
    return ContentService
      .createTextOutput(JSON.stringify({success: true}))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({success: false, error: error.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

3. **Deploy the script**
   - Click "Deploy" > "New deployment"
   - Choose "Web app" as the type
   - Set "Execute as" to "Me"
   - Set "Who has access" to "Anyone"
   - Click "Deploy"
   - Copy the web app URL

4. **Update the contact form**
   - Open `app/contact/page.tsx`
   - Replace `YOUR_SCRIPT_ID` in the `GOOGLE_SHEETS_URL` variable with your actual script URL

## Option 2: Using Sheet.best

1. Go to [Sheet.best](https://sheet.best)
2. Create an account and connect your Google Sheet
3. Get your API endpoint URL
4. Replace the `GOOGLE_SHEETS_URL` in `app/contact/page.tsx` with your Sheet.best URL

## Testing the Integration

1. Fill out the contact form on your website
2. Check your Google Sheet to verify the submission appears
3. All form data including timestamp and source will be automatically recorded

## Form Fields

The contact form captures:
- **Name**: Full name of the contact
- **Email**: Email address for follow-up
- **Phone**: Phone number for direct contact
- **Message**: Project details and requirements
- **Timestamp**: Automatic timestamp of submission
- **Source**: Automatically set to "Frame Theory Website"

## Security Notes

- The Google Apps Script approach is secure and doesn't expose your sheet directly
- Form validation is handled client-side with Zod schema validation
- All required fields are validated before submission
- Success/error messages are displayed to users

## Troubleshooting

If form submissions aren't working:
1. Check the browser console for errors
2. Verify the Google Apps Script URL is correct
3. Ensure the Google Apps Script has proper permissions
4. Test the script directly in the Apps Script editor

For additional support, refer to the Google Apps Script documentation or Sheet.best support.