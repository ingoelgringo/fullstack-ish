import express from "express";
import path from "path";

const app = express();

const port = process.env.PORT || 3000;

app.get("/api", (_request, response) => {
  response.send({ hello: "world" });
});

app.use(express.static(path.join(path.resolve(), "dist")));

app.listen(port, () => {
  console.log("Vårt backend är redo på port: ", port);
});
