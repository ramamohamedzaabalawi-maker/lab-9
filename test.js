
const BASE = "http://localhost:5000";

async function request(method, path, body) {
  try {
    const res = await fetch(BASE + path, {
      method,
      headers: { "Content-Type": "application/json" },
      body: body ? JSON.stringify(body) : undefined,
    });

    const text = await res.text();

    console.log(`${method} ${path} -> ${res.status}`, text);

    if (!text) return null;

    try {
     return JSON.parse(text);
     } catch {
     return text;
     }
  } catch (err) {
    console.log("Request failed:", err.message);
    return null;
  }
}

async function main() {

  // CREATE two posts
  const post1 = await request("POST", "/posts", {
    name: "rama",
    content: "hello"
  });

  const post2 = await request("POST", "/posts", {
    name: "mohamed",
    content: "goodbye"
  });

  if (!post1?._id || !post2?._id) {
    console.log("Post creation failed. Stopping tests.");
    return;
  }

  const id1 = post1._id;
  const id2 = post2._id;

  // READ all posts
  await request("GET", "/posts");

  // READ one post
  await request("GET", `/posts/${id1}`);

  // UPDATE post
  await request("PUT", `/posts/${id1}`, {
    content: "edited post"
  });

  // CREATE comment
  await request("POST", `/posts/${id1}/comments`, {
    comment: "nice post"
  });

  // READ comments
  await request("GET", `/posts/${id1}/comments`);

  // CREATE comment for second post
  await request("POST", `/posts/${id2}/comments`, {
    comment: "second post comment"
  });

  // DELETE second post
  await request("DELETE", `/posts/${id2}`);

  // READ all posts again
  await request("GET", "/posts");

  // Test non-existing post
  await request("GET", "/posts/000000000000000000000000");

  console.log("All tests completed!");
}

main();
