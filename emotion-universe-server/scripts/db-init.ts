import 'dotenv/config'
import fs from 'node:fs'
import path from 'node:path'
import mysql from 'mysql2/promise'

async function main() {
  const host = process.env.MYSQL_HOST || '127.0.0.1'
  const port = Number(process.env.MYSQL_PORT || 3306)
  const user = process.env.MYSQL_USER || 'root'
  const password = process.env.MYSQL_PASSWORD || ''
  const conn = await mysql.createConnection({
    host,
    port,
    user,
    password,
    multipleStatements: true,
  })
  const schemaPath = path.resolve(process.cwd(), 'db/schema.sql')
  const sql = fs.readFileSync(schemaPath, 'utf8')
  await conn.query(sql)
  await conn.end()
  // eslint-disable-next-line no-console
  console.log('MySQL schema initialized.')
}

main().catch((e) => {
  // eslint-disable-next-line no-console
  console.error(e)
  process.exit(1)
})

