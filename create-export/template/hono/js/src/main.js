import { Hono } from "hono";

const app = new Hono();

app.get("/", c => {
	c.header("");
});

export default app.fetch;