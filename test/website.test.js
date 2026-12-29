import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { after, before, test } from "node:test";
import { fileURLToPath } from "node:url";

let wrangler;
let website;

before(async () => {
	wrangler = spawn(
		process.execPath,
		[
			"node_modules/wrangler/bin/wrangler.js",
			"dev",
			"--port=0",
			"--inspector-port=0",
			"--show-interactive-dev-session=false",
		],
		{
			cwd: fileURLToPath(new URL("..", import.meta.url)),
			env: { ...process.env, NO_COLOR: "1" },
		},
	);
	website = await new Promise((resolve, reject) => {
		let output = "";
		const read = (chunk) => {
			output += chunk;
			const ready = output.match(/Ready on (http:\/\/\S+)/);
			if (ready) resolve(ready[1]);
		};
		wrangler.stdout.on("data", read);
		wrangler.stderr.on("data", read);
		wrangler.on("exit", () => reject(new Error(output)));
	});
}, { timeout: 60_000 });

after(async () => {
	if (wrangler?.exitCode === null) {
		wrangler.kill();
		await once(wrangler, "exit");
	}
});

test("the start page opens", async () => {
	const response = await fetch(website);
	assert.equal(response.status, 200);
	assert.match(response.headers.get("content-type"), /text\/html/);
});

test("an unknown address shows the website's 404 page", async () => {
	const response = await fetch(`${website}/unknown`);
	assert.equal(response.status, 404);
	assert.match(await response.text(), /<html/);
});

for (const path of ["/", "/unknown"]) {
	test(`the browser exchanges no data with other servers on ${path}`, async () => {
		const { headers } = await fetch(`${website}${path}`);
		assert.equal(
			headers.get("content-security-policy"),
			"default-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'self'",
		);
	});
}
