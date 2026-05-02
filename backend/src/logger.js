import axios from "axios";

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiI4MTQ3MjMxMDQwMTNAdHJwLnNybXRyaWNoeS5lZHUuaW4iLCJleHAiOjE3Nzc3MDcyNDEsImlhdCI6MTc3NzcwNjM0MSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImNmYjNiODM3LTIzNjAtNDg1MC1hZmU1LTc0OTQyYWU5MTIyNyIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImFqYXkuayIsInN1YiI6ImY2Njc2ZDEwLTlhNWYtNGIxYi04MTI5LTJjODUzZjgxMjBmMCJ9LCJlbWFpbCI6IjgxNDcyMzEwNDAxM0B0cnAuc3JtdHJpY2h5LmVkdS5pbiIsIm5hbWUiOiJhamF5LmsiLCJyb2xsTm8iOiI4MTQ3MjMxMDQwMTMiLCJhY2Nlc3NDb2RlIjoiUWticHhIIiwiY2xpZW50SUQiOiJmNjY3NmQxMC05YTVmLTRiMWItODEyOS0yYzg1M2Y4MTIwZjAiLCJjbGllbnRTZWNyZXQiOiJHSEdVenBwRXJIWFdrdmZkIn0.ubH2IXBRIlSCmeyEFBesQtDxXWFl4IN0ss8vcvY1mTo"

export const Log = async (stack, level, pkg, message) => {
  try {
    await axios.post(
      "http://20.207.122.201/evaluation-service/logs",
      {
        stack,
        level,
        package: pkg,
        message
      },
      {
        headers: {
          Authorization:`Bearer ${TOKEN}`
        }
      }
    );
  } catch (err) {
    console.log("error:", err.message);
  }
};