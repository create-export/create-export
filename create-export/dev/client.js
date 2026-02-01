import client, { render, increment } from "https://ihasq-a4crgd2.export.dev";

await render((count) => $`#count`.textContent = count);

await increment();

fetch("https://myapp-test.export.dev", {
	method: "POST",
	body: JSON.stringify({
		operation: "auth",
		provider: "google"
	})
})