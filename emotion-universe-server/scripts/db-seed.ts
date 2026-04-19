import 'dotenv/config'
import fs from 'node:fs'
import path from 'node:path'
import mysql from 'mysql2/promise'
import type { RowDataPacket } from 'mysql2'

async function main() {
  const host = process.env.MYSQL_HOST || '127.0.0.1'
  const port = Number(process.env.MYSQL_PORT || 3306)
  const user = process.env.MYSQL_USER || 'root'
  const password = process.env.MYSQL_PASSWORD || ''
  const database = process.env.MYSQL_DATABASE || 'emotion_universe'

  const conn = await mysql.createConnection({
    host,
    port,
    user,
    password,
    database,
    multipleStatements: true,
  })

  const seedPath = path.resolve(process.cwd(), '..', 'emotion-universe', 'db', 'seed_luyoujie.sql')
  const sql = fs.readFileSync(seedPath, 'utf8')
  await conn.query(sql)

  const [rows] = await conn.query<
    (RowDataPacket & {
      users: number
      emotions: number
      tasks: number
      habits: number
    })[]
  >(
    `SELECT
       (SELECT COUNT(*) FROM users) AS users,
       (SELECT COUNT(*) FROM emotion_entries) AS emotions,
       (SELECT COUNT(*) FROM tasks) AS tasks,
       (SELECT COUNT(*) FROM habit_checkins) AS habits`,
  )
  const summary = rows[0]

  await conn.end()

  // eslint-disable-next-line no-console
  console.log('Seed imported: seed_luyoujie.sql')
  // eslint-disable-next-line no-console
  console.log(`Database: ${database}`)
  // eslint-disable-next-line no-console
  console.log(
    `Counts — users: ${summary?.users ?? 0}, emotion_entries: ${summary?.emotions ?? 0}, tasks: ${summary?.tasks ?? 0}, habit_checkins: ${summary?.habits ?? 0}`,
  )
}

main().catch((e) => {
  // eslint-disable-next-line no-console
  console.error(e)
  process.exit(1)
})

