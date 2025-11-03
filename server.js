import jsonServer from "json-server";
import path from "path";
import { fileURLToPath } from "url";

// Ye 2 line __dirname generate karne ke liye (ES Module me by default nahi hota)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, "db.json"));
const middlewares = jsonServer.defaults();

const PORT = process.env.PORT || 10000;

server.use(middlewares);
server.use(router);

server.listen(PORT, () => {
  console.log(`✅ JSON Server running on port ${PORT}`);
});
