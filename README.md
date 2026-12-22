# Employee Management Application

## Problem

HR teams need to spot missing managers, duplicate IDs and circular reporting lines before publishing a directory.

```mermaid
flowchart LR
    N0["Directory editor"] --> N1["ID index"] --> N2["Manager traversal"] --> N3["Searchable directory"]
```

## Reporting line explorer

Edit the fictional directory below. Use a blank manager for a root. Search by person, department or reporting chain. IDs are case sensitive.

![Reporting line explorer running locally with fictional input](review/preview.png)

Download the repository and open [review/index.html](review/index.html) locally. Expand **Edit input records**, change the example JSON and select **Apply changes**. Filter the table to export just the visible rows. This standalone tool processes up to 500 records in memory and has no live connection to the main application.

Run `node review/analysis.test.cjs` from the repository root to check the calculations and input validation with Node.js 22.

## Angular directory

With Node.js 22 and npm installed, run `cd Frontend`, `npm ci` and `npm start`. Open the URL printed by Angular CLI.

Add, edit and search fictional employees. The form checks for duplicate IDs and reporting cycles. Reassign direct reports before removing a manager. Copy the directory JSON into the separate explorer below to inspect the full chain. Both tools keep edits in memory. There is no backend or authentication.
