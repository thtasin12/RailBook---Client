import { MongoClient, ProfilingLevel, type Db} from "mongodb";
import { env } from "./env.js";


export const mongoClient = new MongoClient(env.MONGODB_URI, {
    maxPoolSize: 20,
    serverSelectionTimeoutMS: 5000,
})

let database: Db | null = null

export async function connectToDatabase(): Promise<void> {
    await mongoClient.connect()
    
    const db = mongoClient.db()

    await db.command({ping: 1})

    database = db

    console.log(`MongoDB connected: ${database.databaseName}`)
}

export function getDatabase(): Db {
    if (!database) {
        throw new Error("Database is not connected.")
    }

    return database
}

export async function closeDatabaseConnected(): Promise<void> {
    await mongoClient.close()
    database = null
    console.log("MongoDB connection closed.")
}