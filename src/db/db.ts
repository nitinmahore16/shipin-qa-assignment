import { Client } from 'pg';

export async function connect() {
  const client = new Client({
    connectionString: process.env.DB_CONN || 'postgresql://postgres:mypassword@localhost:5432/mydatabase'
  });
  await client.connect();
  return client;
}

export async function createUser(name: string) {
  const client = await connect();
  await client.query('CREATE TABLE IF NOT EXISTS users(id SERIAL PRIMARY KEY, name TEXT)');
  const res = await client.query('INSERT INTO users(name) VALUES($1) RETURNING *', [name]);
  await client.end();
  return res.rows[0];
}

export async function readUsers() {
  const client = await connect();
  const res = await client.query('SELECT * FROM users');
  await client.end();
  return res.rows;
}

export async function updateUser(id: number, name: string) {
  const client = await connect();
  await client.query('UPDATE users SET name=$1 WHERE id=$2', [name, id]);
  await client.end();
}

export async function deleteUser(id: number) {
  const client = await connect();
  await client.query('DELETE FROM users WHERE id=$1', [id]);
  await client.end();
}
