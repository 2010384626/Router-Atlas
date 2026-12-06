import { loadServerEnv } from "../env"
import { createDatabase } from "./client"

const database = createDatabase(loadServerEnv().DATABASE_URL)
database.close()
console.log("Database migrations complete")
