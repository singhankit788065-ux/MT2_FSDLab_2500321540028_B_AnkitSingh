# Experiment 2 and Experiment 3: Steps

## Experiment 2: MongoDB database and collection

MongoDB is already installed locally. Do not reinstall it.

1. Make sure the MongoDB Windows service is running. In PowerShell, check it with:

   ```powershell
   Get-Service MongoDB
   ```

   If it is stopped, start it from an elevated PowerShell:

   ```powershell
   Start-Service MongoDB
   ```

2. Open PowerShell in this project folder and install the Node.js packages:

   ```powershell
   npm install
   ```

3. Create the database `studentDB` and its `students` collection:

   ```powershell
   npm run db:setup
   ```

   The command is safe to run again; it creates the collection only if it does
   not already exist.

4. To check the database manually, open MongoDB Shell (`mongosh`) and run:

   ```javascript
   use studentDB
   show collections
   ```

   The collection list should include `students`. If `mongosh` is not installed,
   the `npm run db:setup` command above is sufficient.

## Experiment 3: Basic Express GraphQL API

1. Confirm the MongoDB service is running and that Experiment 2's setup command
   has completed.

2. From the project folder, start the API:

   ```powershell
   npm start
   ```

3. The server listens locally at:

   ```text
   http://localhost:4000/graphql
   ```

4. In a second PowerShell window, add a student with a GraphQL mutation:

   ```powershell
   $body = @{
     query = 'mutation { addStudent(name: "Asha", age: 20, course: "Computer Science") { id name age course } }'
   } | ConvertTo-Json

   Invoke-RestMethod -Uri "http://localhost:4000/graphql" `
     -Method Post -ContentType "application/json" -Body $body
   ```

5. Query the students collection through GraphQL:

   ```powershell
   $body = @{
     query = "{ students { id name age course } }"
   } | ConvertTo-Json

   Invoke-RestMethod -Uri "http://localhost:4000/graphql" `
     -Method Post -ContentType "application/json" -Body $body
   ```

6. To look up one student, use the `id` returned by the mutation:

   ```powershell
   $studentId = "PASTE_THE_RETURNED_ID_HERE"
   $body = @{
     query = ('{ student(id: "' + $studentId + '") { id name age course } }')
   } | ConvertTo-Json

   Invoke-RestMethod -Uri "http://localhost:4000/graphql" `
     -Method Post -ContentType "application/json" -Body $body
   ```

7. Stop the server with `Ctrl+C` in the terminal running `npm start`.

The database connection defaults to `mongodb://127.0.0.1:27017`. Set the
`MONGODB_URI` environment variable if the local MongoDB server uses a different
connection string. Set `PORT` to change the API port from `4000`.
