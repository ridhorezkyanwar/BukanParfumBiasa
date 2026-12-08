import assert from "node:assert/strict";
import { test } from "node:test";
import {
  DEMO_PRODUCTS,
  mapContentfulProduct,
  resolveProducts,
} from "../product-utils.js";

test("demo catalogue is clearly labelled and internally consistent", () => {
  assert.equal(DEMO_PRODUCTS.length, 3);
  assert.equal(new Set(DEMO_PRODUCTS.map((product) => product.id)).size, 3);
  for (const product of DEMO_PRODUCTS) {
    assert.match(product.name, /\(Contoh\)$/, "demo names must be labelled");
    assert.ok(Number.isInteger(product.price) && product.price > 0);
    assert.ok(typeof product.category === "string" && product.category.length > 0);
    assert.equal(typeof product.featured, "boolean");
  }
  assert.equal(DEMO_PRODUCTS.filter((product) => product.featured).length, 1);
});

test("mapContentfulProduct flattens the CMS entry shape", () => {
  const item = {
    sys: { id: "abc123" },
    fields: {
      name: "Amber",
      description: "Warm",
      price: 199000,
      category: "Warm & Woody",
      image: { fields: { file: { url: "//images.ctfassets.net/amber.jpg" } } },
      featured: true,
    },
  };
  assert.deepEqual(mapContentfulProduct(item), {
    id: "abc123",
    name: "Amber",
    description: "Warm",
    price: 199000,
    category: "Warm & Woody",
    image: "//images.ctfassets.net/amber.jpg",
    featured: true,
  });
});

test("mapContentfulProduct tolerates entries without an image", () => {
  const result = mapContentfulProduct({
    sys: { id: "no-image" },
    fields: { name: "Citrus", price: 129000 },
  });
  assert.equal(result.image, undefined);
  assert.equal(result.id, "no-image");
});

test("resolveProducts falls back to the demo catalogue", () => {
  assert.equal(resolveProducts([]), DEMO_PRODUCTS);
  assert.equal(resolveProducts(undefined), DEMO_PRODUCTS);
  assert.equal(resolveProducts(null), DEMO_PRODUCTS);
});

test("resolveProducts maps real entries without mutating input", () => {
  const items = [
    {
      sys: { id: "one" },
      fields: { name: "One", price: 1000, category: "Fresh" },
    },
    {
      sys: { id: "two" },
      fields: { name: "Two", price: 2000, category: "Woody", featured: true },
    },
  ];
  const snapshot = structuredClone(items);
  const result = resolveProducts(items);
  assert.deepEqual(items, snapshot);
  assert.deepEqual(
    result.map((product) => product.id),
    ["one", "two"]
  );
  assert.equal(result[1].featured, true);
  assert.notEqual(result, items);
});
