# Step 4: Testing the Web API Endpoints

Before building the frontend, verify that all backend endpoints are functioning properly.

---

## 1. Start the API Server

In your terminal inside the `SimpleApi` directory:

```bash
dotnet run
```
*(Or use `dotnet watch run` to enable automatic hot reloading on file edits)*

The API is accessible at:
- **HTTP**: `http://localhost:5178`
- **HTTPS**: `https://localhost:7012`

---

## 2. Testing via `.http` File in the IDE

Open `SimpleApi.http` in your editor and click **Send Request** directly above each request:

```http
@SimpleApi_HostAddress = http://localhost:5178

### 1. Get all staff
GET {{SimpleApi_HostAddress}}/api/staff
Accept: application/json

### 2. Search staff
GET {{SimpleApi_HostAddress}}/api/staff?search=Alice
Accept: application/json

### 3. Filter by department
GET {{SimpleApi_HostAddress}}/api/staff?department=Engineering
Accept: application/json

### 4. Get by ID
GET {{SimpleApi_HostAddress}}/api/staff/1
Accept: application/json

### 5. Create a new staff member
POST {{SimpleApi_HostAddress}}/api/staff
Content-Type: application/json

{
  "firstName": "Ada",
  "lastName": "Lovelace",
  "email": "ada.lovelace@company.com",
  "department": "Engineering",
  "jobTitle": "Lead Architect",
  "hireDate": "2024-01-15",
  "salary": 95000,
  "isActive": true
}

### 6. Update staff member
PUT {{SimpleApi_HostAddress}}/api/staff/1
Content-Type: application/json

{
  "firstName": "Alice",
  "lastName": "Johnson",
  "email": "alice.johnson@company.com",
  "department": "Engineering",
  "jobTitle": "VP of Engineering",
  "hireDate": "2021-03-15",
  "salary": 98000,
  "isActive": true
}

### 7. Delete staff member
DELETE {{SimpleApi_HostAddress}}/api/staff/6
```

---

## 3. Testing via Terminal (`curl`)

### Query all staff:
```bash
curl -i http://localhost:5178/api/staff
```

### Search by keyword:
```bash
curl -i "http://localhost:5178/api/staff?search=Engineering"
```

### Create a new staff record:
```bash
curl -i -X POST http://localhost:5178/api/staff \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Grace",
    "lastName": "Hopper",
    "email": "grace.hopper@company.com",
    "department": "Engineering",
    "jobTitle": "Computer Scientist",
    "hireDate": "2024-02-01",
    "salary": 92000,
    "isActive": true
  }'
```

---

⬅️ **Previous**: [03. Minimal API Endpoints](./03-building-minimal-api-endpoints.md) | ➡️ **Next Step**: [05. Setting Up React Client](./05-setting-up-react-client.md)
