import express from "express"
import redis from "./redis.js"
import axios from "axios"
import cors from "cors"
const app = express()
app.use(cors())
app.listen(9000)

app.get("/all", async (req, res) => {
    const cachedValue = await redis.get("courses")
    if (cachedValue) {
        return res.json(JSON.parse(cachedValue));
    }
    else {
        const response = await axios.get("https://codehelp-apis.vercel.app/api/get-top-courses");
        const combined = [...response.data.data.Business, ...response.data.data.Development, ...response.data.data.Design, ...response.data.data.Lifestyle]
        await redis.set("courses", JSON.stringify(combined), "EX", 10)
        return res.json(combined);
    }
})

app.get("/business", async (req, res) => {
  const cachedValue = await redis.get("business");
  if (cachedValue) {
    return res.json(JSON.parse(cachedValue));
  } else {
    const response = await axios.get(
      "https://codehelp-apis.vercel.app/api/get-top-courses"
    );
    const combined = [
      ...response.data.data.Business,
    ];
    await redis.set("business", JSON.stringify(combined), "EX", 10);
    return res.json(combined);
  }
});

app.get("/development", async (req, res) => {
  const cachedValue = await redis.get("development");
  if (cachedValue) {
    return res.json(JSON.parse(cachedValue));
  } else {
    const response = await axios.get(
      "https://codehelp-apis.vercel.app/api/get-top-courses"
    );
    const combined = [
      ...response.data.data.Development
    ];
    await redis.set("development", JSON.stringify(combined), "EX", 10);
    return res.json(combined);
  }
});

app.get("/design", async (req, res) => {
  const cachedValue = await redis.get("design");
  if (cachedValue) {
    return res.json(JSON.parse(cachedValue));
  } else {
    const response = await axios.get(
      "https://codehelp-apis.vercel.app/api/get-top-courses"
    );
    const combined = [
      ...response.data.data.Design
    ];
    await redis.set("design", JSON.stringify(combined), "EX", 10);
    return res.json(combined);
  }
});

app.get("/lifestyle", async (req, res) => {
  const cachedValue = await redis.get("lifestyle");
  if (cachedValue) {
    return res.json(JSON.parse(cachedValue));
  } else {
    const response = await axios.get(
      "https://codehelp-apis.vercel.app/api/get-top-courses"
    );
    const combined = [
      ...response.data.data.Lifestyle
    ];
    await redis.set("lifestyle", JSON.stringify(combined), "EX", 10);
    return res.json(combined);
  }
});