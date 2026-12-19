// Sable Browser server
// Serves the browser front end (public/), your own Ultraviolet build (dist/),
// the bare-mux worker, the Epoxy + libcurl transports, and a Wisp endpoint.
//
//   pnpm install
//   pnpm build        (builds Ultraviolet from src/ into dist/)
//   pnpm start        (http://localhost:8080)

import { createServer } from "node:http";
import { existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import Fastify from "fastify";
import fastifyStatic from "@fastify/static";
import { server as wisp, logging } from "@mercuryworkshop/wisp-js/server";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const publicPath = join(root, "public");
const uvPath = join(root, "dist");
const mods = join(root, "node_modules", "@mercuryworkshop");
const baremuxPath = join(mods, "bare-mux", "dist");
const epoxyPath = join(mods, "epoxy-transport", "dist");
const libcurlPath = join(mods, "libcurl-transport", "dist");

if (!existsSync(join(uvPath, "uv.bundle.js"))) {
	console.error("dist/ is missing. Run `pnpm build` first so Ultraviolet gets built from src/.");
	process.exit(1);
}

// Wisp settings: quiet logs, and don't let people reach your own network through the proxy.
logging.set_level(logging.WARN);
Object.assign(wisp.options, {
	allow_udp_streams: false,
	allow_private_ips: false,
	allow_loopback_ips: false,
});

const app = Fastify({
	serverFactory: (handler) =>
		createServer()
			.on("request", (req, res) => handler(req, res))
			.on("upgrade", (req, socket, head) => {
				if (req.url.endsWith("/wisp/")) wisp.routeRequest(req, socket, head);
				else socket.end();
			}),
});

app.register(fastifyStatic, { root: publicPath, decorateReply: true });

// Our own uv.config.js (paths under /uv/) wins over the one in dist/.
app.get("/uv/uv.config.js", (req, reply) => reply.sendFile("uv/uv.config.js", publicPath));

app.register(fastifyStatic, { root: uvPath, prefix: "/uv/", decorateReply: false });
app.register(fastifyStatic, { root: baremuxPath, prefix: "/baremux/", decorateReply: false });
app.register(fastifyStatic, { root: epoxyPath, prefix: "/epoxy/", decorateReply: false });
app.register(fastifyStatic, { root: libcurlPath, prefix: "/libcurl/", decorateReply: false });

app.setNotFoundHandler((req, reply) => reply.code(404).type("text/html").sendFile("404.html", publicPath));

const port = parseInt(process.env.PORT || "8080", 10);

function shutdown() {
	console.log("Shutting down");
	app.close().then(() => process.exit(0));
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

app.listen({ port, host: "0.0.0.0" }).then(() => {
	console.log(`Sable Browser running on http://localhost:${port}`);
});
