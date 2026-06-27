# Portfolio Contact API — Spring Boot + MySQL

Backend exposing a single REST API used by the portfolio's contact form, backed
by a free online MySQL database.

```
POST /api/contact
Content-Type: application/json

{
  "name": "Recruiter Name",
  "email": "recruiter@company.com",
  "subject": "Interview opportunity",
  "message": "Hi Kratika, we'd like to schedule..."
}
```

`GET /api/contact` lists stored messages (for your own review — remove or secure before going fully public).

## Folder structure
```
backend/
├── pom.xml
├── .env.example
└── src/main/
    ├── java/com/kratika/portfolio/
    │   ├── PortfolioBackendApplication.java
    │   ├── controller/
    │   │   ├── ContactController.java
    │   │   └── GlobalExceptionHandler.java
    │   ├── service/ContactService.java
    │   ├── repository/ContactMessageRepository.java
    │   └── entity/
    │       ├── ContactMessage.java
    │       └── ContactRequest.java
    └── resources/application.properties
```

## 1. Get a free online MySQL database
Pick any one of these free options and create a database:

- **Railway** → New Project → Add MySQL plugin → copy connection details from the "Connect" tab.
- **Aiven** (free tier) → Create Service → MySQL → copy host, port, user, password, db name.
- **Clever Cloud** → Add-ons → MySQL (free "dev" plan).
- **FreeSQLDatabase.com** → sign up → instantly get a free hosted MySQL database.

Whichever you pick, you'll end up with: a host, port, database name, username, password.

## 2. Set environment variables
Copy `.env.example` and fill in your real values:
```
DB_HOST=your-mysql-host.example.com
DB_PORT=3306
DB_NAME=portfolio_db
DB_USER=your_db_user
DB_PASSWORD=your_db_password
```

Locally (PowerShell):
```powershell
$env:DB_HOST="your-mysql-host.example.com"
$env:DB_PORT="3306"
$env:DB_NAME="portfolio_db"
$env:DB_USER="your_db_user"
$env:DB_PASSWORD="your_db_password"
```
Locally (macOS/Linux):
```bash
export DB_HOST=your-mysql-host.example.com
export DB_PORT=3306
export DB_NAME=portfolio_db
export DB_USER=your_db_user
export DB_PASSWORD=your_db_password
```

`application.properties` already reads these via `${DB_HOST}`, `${DB_PORT}`, etc.
Spring Boot's `ddl-auto=update` will auto-create the `contact_messages` table
the first time the app starts — no manual schema setup needed.

## 3. Run locally
```bash
mvn spring-boot:run
```
API available at http://localhost:8080/api/contact

## 4. Deploy on Render (free)
1. Push this `backend/` folder to a GitHub repo (or the whole monorepo — Render lets you set a root directory).
2. Render dashboard → New → Web Service → connect repo, set **Root Directory** to `backend` if using the monorepo.
3. Build command: `./mvnw clean package -DskipTests`
4. Start command: `java -jar target/portfolio-backend-1.0.0.jar`
5. Add the `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` environment variables in Render's dashboard.
6. Deploy. You'll get a URL like `https://kratika-backend.onrender.com`.

## 5. Deploy on Railway (free)
1. Push to GitHub.
2. Railway → New Project → Deploy from GitHub repo (set root directory to `backend` if monorepo).
3. Add a MySQL plugin in the same Railway project, or use external credentials from step 1.
4. Set the same `DB_*` environment variables in Railway's Variables tab.
5. Deploy and copy the generated public URL.

## Switching back to H2 (optional, for offline local testing)
If you don't want to set up MySQL just to try the app locally, comment out the
MySQL block in `application.properties` and uncomment the H2 fallback block —
no code changes needed.
