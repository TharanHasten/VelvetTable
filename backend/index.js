import dotenv from "dotenv"
import express from 'express'
import connectionDb from "./db/index.js"

dotenv.config()

connectionDb()