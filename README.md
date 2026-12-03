# 🎬 Compressify

**Compressify** is a video compression web application that helps users reduce video file sizes while maintaining good video quality.

Upload videos, choose your preferred compression quality, monitor real-time progress, and download compressed videos with ease.

---

## 🚀 Features

- 📤 **Video Upload** – Upload videos using drag and drop or file selection.
- 🎥 **Multiple Formats** – Supports MP4, MOV, AVI, MKV, and WebM.
- ⚙️ **Quality Selection** – Choose between Low, Medium, and High compression.
- ⚡ **Video Compression** – Compress videos using FFmpeg.
- 📊 **Real-Time Progress** – Track compression progress using Socket.IO.
- 📉 **Compression Statistics** – View original size, compressed size, and percentage of space saved.
- ⬇️ **Download Compressed Video** – Download the processed video.
- ❌ **Cancel Compression** – Cancel an ongoing compression process.
- 📱 **Responsive UI** – Works across desktop, tablet, and mobile devices.

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- React Router DOM
- Axios
- Socket.IO Client
- CSS

### Backend
- Node.js
- Express.js
- Socket.IO
- FFmpeg Static
- Fluent FFmpeg
- FFprobe Static
- Multer
- Express Rate Limit
- CORS
- Node-Cron

### Development Tools
- Nodemon
- npm

---

## 📂 Project Structure

```text
Compressify/
│
├── client/
│   ├── src/
│   │   ├── Service/
│   │   ├── components/
│   │   │   ├── Navbar/
│   │   │   ├── Footer/
│   │   │   ├── Upload/
│   │   │   └── Progress/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── uploads/
│   │   └── compressed/
│   ├── index.js
│   └── package.json
│
└── README.md
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/videos/metadata` | Extract video metadata |
| POST | `/api/videos/compress` | Compress uploaded video |
| GET | `/api/videos/download/:filename` | Download compressed video |
| POST | `/api/videos/cancel` | Cancel compression |

---

## 🎚️ Compression Quality

| Quality | CRF | Description |
|---|---:|---|
| Low | 32 | Higher compression, smaller file size |
| Medium | 28 | Balanced compression and quality |
| High | 23 | Better visual quality |

*Actual output size and processing time depend on the input video and encoding settings.*

---

## 🔄 How It Works

1. **Upload Video** – Select or drag and drop a video.
2. **Choose Quality** – Select Low, Medium, or High quality.
3. **Start Compression** – FFmpeg processes the uploaded video.
4. **Track Progress** – Socket.IO provides real-time compression updates.
5. **Download Video** – Download the compressed video and check the space saved.

---

## 🔒 Security & Validation

- Video file type validation.
- File size restrictions.
- API rate limiting using Express Rate Limit.
- CORS configuration.
- Temporary upload file handling.
- Compression cancellation support.

---

## 📌 Future Improvements

- [ ] Video preview before compression.
- [ ] Before-and-after video comparison.
- [ ] Advanced compression settings.
- [ ] Batch video compression.
- [ ] Improved compression performance.
- [ ] Compression history.
- [ ] Cloud storage integration.

---

## 👨‍💻 Author

**Aayush Mishra**

- GitHub: [Aayush2056](https://github.com/Aayush2056)

---

## ⭐ Support

If you find Compressify useful, consider giving this repository a ⭐ on GitHub.

**Compressify – Fast. Simple. Free.**
