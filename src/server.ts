import { error } from "node:console";
import { app } from "./app.js";
import { env } from "./config/env.js";


// start http server

const server = app.listen(env.PORT, () => {
    console.log(`
    status      : Running
    Environment : ${env.NODE_ENV}
    Port        : ${env.PORT}
    URL         : http://localhost:${env.PORT}
    `)
})

server.on("error", (error: NodeJS.ErrnoException) => {
    console.error("Server error: ", error)
    process.exitCode = 1
})

let isShuttingDown = false

const shutdown = (signal: string) => {
    if (isShuttingDown) return

    isShuttingDown = true

    console.log(`${signal} received. Shutting down...`)

    server.close((error) => {
        if (error) {
            console.log("Server shutdown error: ", error)
            process.exitCode = 1
            return
        }
        console.log("RailBook API closed successfully.")
    })
}


process.once("SIGINT", () => shutdown("SIGINT")) 
process.once("SIGTERM", () => shutdown("SIGTERM")) 