import express from "express";
import axios from "axios";
import { Log } from "./logger.js";

const router = express.Router();

const BASE_URL = "http://20.207.122.201/evaluation-service/notifications";
const TOKEN ="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiI4MTQ3MjMxMDQwMTNAdHJwLnNybXRyaWNoeS5lZHUuaW4iLCJleHAiOjE3Nzc3MDcyNDEsImlhdCI6MTc3NzcwNjM0MSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImNmYjNiODM3LTIzNjAtNDg1MC1hZmU1LTc0OTQyYWU5MTIyNyIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImFqYXkuayIsInN1YiI6ImY2Njc2ZDEwLTlhNWYtNGIxYi04MTI5LTJjODUzZjgxMjBmMCJ9LCJlbWFpbCI6IjgxNDcyMzEwNDAxM0B0cnAuc3JtdHJpY2h5LmVkdS5pbiIsIm5hbWUiOiJhamF5LmsiLCJyb2xsTm8iOiI4MTQ3MjMxMDQwMTMiLCJhY2Nlc3NDb2RlIjoiUWticHhIIiwiY2xpZW50SUQiOiJmNjY3NmQxMC05YTVmLTRiMWItODEyOS0yYzg1M2Y4MTIwZjAiLCJjbGllbnRTZWNyZXQiOiJHSEdVenBwRXJIWFdrdmZkIn0.ubH2IXBRIlSCmeyEFBesQtDxXWFl4IN0ss8vcvY1mTo"

router.get("/notification", async (req, res) => {
    try {
      const response = await axios.get(BASE_URL, {
        headers: { Authorization: `Bearer ${TOKEN}` }
      });
  
      res.json(response.data);
  
    } catch (err) {
      console.log("STATUS:", err.response?.status);
      console.log("DATA:", err.response?.data);
      console.log("MESSAGE:", err.message);
  
      res.status(500).json({ message: "Error fetching notifications" });
    }
  });


router.get("/notifications/top", async (req, res) => {
  try {
    const response = await axios.get(BASE_URL, {
      headers: { Authorization: `Bearer ${TOKEN}` }
    });

    const notifications = response.data.notifications || [];

    const priority = {Placement: 3,Result: 2,Event: 1  };

    const top = notifications
      .filter(n => !n.isRead)
      .sort((a, b) => {
        const diff = priority[b.Type] - priority[a.Type];
        if (diff !== 0) return diff;

        return new Date(b.Timestamp) - new Date(a.Timestamp);
      })
      .slice(0, 10);
    await Log("backend", "info", "service", "Top notifications fetched");
    res.json(top);
  } catch (err) {
    await Log("backend", "error", "service", "Top notifications failed");
    res.json({msg:"error"});
  }
});

export default router;