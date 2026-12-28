# Student database and GraphQL API

## Experiment 2: Install MongoDB and create the database

On Windows, install MongoDB Community Server from an elevated PowerShell:

```powershell
winget install --id MongoDB.Server --exact
```

Keep the MongoDB service running (the MSI installer can configure it as a Windows
service). Install MongoDB Shell (`mongosh`) separately if it was not included:

```powershell
winget install --id MongoDB.Shell --exact
```

Open a new terminal, connect to the local server, and create the required
database and collection:

```powershell
mongosh
```

In the MongoDB shell:

```javascript
use studentDB
db.createCollection("students")
show collections
```

MongoDB creates a database when its first collection or document is written.
Alternatively, after installing the Node dependencies, run `npm run db:setup`;
it creates `studentDB.students` if it does not already exist. The script uses
`mongodb://127.0.0.1:27017` by default. Set `MONGODB_URI` to use another local
MongoDB connection string.

## Experiment 3: Express GraphQL API

Requirements: Node.js 20.19+ and a running local MongoDB server.

```powershell
npm install
npm run db:setup
npm start
```

The GraphQL endpoint is <http://localhost:4000/graphql>. Send GraphQL queries
and mutations to it with a GraphQL client or an HTTP POST request. For example:

```powershell
Invoke-RestMethod -Uri http://localhost:4000/graphql `
  -Method Post -ContentType "application/json" `
  -Body '{"query":"{ students { id name age course } }"}'
```

To add a student:

```powershell
Invoke-RestMethod -Uri http://localhost:4000/graphql `
  -Method Post -ContentType "application/json" `
  -Body '{"query":"mutation { addStudent(name: \"Asha\", age: 20, course: \"Computer Science\") { id name age course } }"}'
```

It also supports looking up one student with `student(id: ID!)`. The server
listens on loopback only (`127.0.0.1`) and can use a different port via `PORT`.
The `age` field is nullable in query results so existing student records without
an age can still be returned; new students must provide an age.
