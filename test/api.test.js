import test from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../src/app.js";

function startServer() {
  const app = createApp();
  return new Promise((resolve) => {
    const server = app.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      resolve({ server, base: `http://127.0.0.1:${port}` });
    });
  });
}

test("GET /api/health returns ok", async () => {
  const { server, base } = await startServer();
  try {
    const res = await fetch(`${base}/api/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.status, "ok");
    assert.equal(typeof body.uptime, "number");
  } finally {
    server.close();
  }
});

test("GET /api/services returns the catalog", async () => {
  const { server, base } = await startServer();
  try {
    const res = await fetch(`${base}/api/services`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.ok(body.count > 0);
    assert.equal(body.count, body.services.length);
    assert.ok(body.services.every((s) => s.id && s.name && Array.isArray(s.tags)));
  } finally {
    server.close();
  }
});

test("GET /api/services/:id returns a single service", async () => {
  const { server, base } = await startServer();
  try {
    const res = await fetch(`${base}/api/services/cloud`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.id, "cloud");
  } finally {
    server.close();
  }
});

test("GET /api/services/:id returns 404 for unknown id", async () => {
  const { server, base } = await startServer();
  try {
    const res = await fetch(`${base}/api/services/does-not-exist`);
    assert.equal(res.status, 404);
    const body = await res.json();
    assert.equal(body.error, "service_not_found");
  } finally {
    server.close();
  }
});

test("GET / serves the landing page", async () => {
  const { server, base } = await startServer();
  try {
    const res = await fetch(`${base}/`);
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.match(html, /Deshmukh/);
  } finally {
    server.close();
  }
});
