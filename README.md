# Backend Skill Checkpoint Express Server

Express.js REST API server สำหรับจัดการระบบคำถามและคำตอบ พร้อมระบบโหวต

## 🚀 Features

- **Questions Management**: สร้าง อ่าน อัปเดต ลบคำถาม
- **Answers System**: เพิ่มและดูคำตอบสำหรับแต่ละคำถาม
- **Voting System**: ระบบโหวตสำหรับคำถามและคำตอบ
- **Search Functionality**: ค้นหาคำถามตามชื่อและหมวดหมู่
- **PostgreSQL Database**: ใช้ฐานข้อมูล PostgreSQL สำหรับจัดเก็บข้อมูล
- **Input Validation**: ตรวจสอบข้อมูลที่รับเข้ามาก่อนประมวลผล

## 📋 Prerequisites

- Node.js (version 16 หรือสูงกว่า)
- PostgreSQL Database
- npm หรือ yarn

## 🛠️ Installation

1. **Clone repository**
   ```bash
   git clone <repository-url>
   cd backend-skill-checkpoint-express-server
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Database Setup**
   - สร้างฐานข้อมูล PostgreSQL ชื่อ `skillcheckpoint`
   - อัปเดต connection string ใน `utils/db.mjs` ตามการตั้งค่าของคุณ

4. **Start server**
   ```bash
   npm start
   ```

Server จะทำงานที่ port 4000

## 🗄️ Database Schema

### Tables

#### `questions`
- `id` (SERIAL PRIMARY KEY)
- `title` (TEXT NOT NULL)
- `description` (TEXT NOT NULL)
- `category` (TEXT NOT NULL)

#### `answers`
- `id` (SERIAL PRIMARY KEY)
- `question_id` (INTEGER REFERENCES questions(id))
- `content` (TEXT NOT NULL)

#### `question_votes`
- `id` (SERIAL PRIMARY KEY)
- `question_id` (INTEGER REFERENCES questions(id))
- `vote` (INTEGER CHECK (vote IN (1, -1)))

## 📡 API Endpoints

### Base URL
```
http://localhost:4000
```

### Questions

#### 1. Create Question
```http
POST /questions
Content-Type: application/json

{
  "title": "คำถามของคุณ",
  "description": "รายละเอียดคำถาม",
  "category": "หมวดหมู่"
}
```

**Response:**
```json
{
  "message": "Question created successfully."
}
```

#### 2. Get All Questions
```http
GET /questions
```

**Response:**
```json
{
  "data": [
    {
      "id": 1,
      "title": "คำถาม",
      "description": "รายละเอียด",
      "category": "หมวดหมู่"
    }
  ]
}
```

#### 3. Get Question by ID
```http
GET /questions/:questionId
```

#### 4. Update Question
```http
PUT /questions/:questionId
Content-Type: application/json

{
  "title": "คำถามที่อัปเดต",
  "description": "รายละเอียดที่อัปเดต",
  "category": "หมวดหมู่ที่อัปเดต"
}
```

#### 5. Delete Question
```http
DELETE /questions/:questionId
```

#### 6. Search Questions
```http
GET /questions/search/find?title=คำค้นหา&category=หมวดหมู่
```

**Query Parameters:**
- `title` (optional): ค้นหาตามชื่อคำถาม
- `category` (optional): ค้นหาตามหมวดหมู่

**Example:**
```http
GET /questions/search?category=music
GET /questions/search?title=JavaScript
GET /questions/search?title=React&category=programming
```

### Answers

#### 1. Add Answer to Question
```http
POST /questions/:questionId/answers
Content-Type: application/json

{
  "content": "เนื้อหาคำตอบ"
}
```

#### 2. Get Answers for Question
```http
GET /questions/:questionId/answers
```

#### 3. Delete All Answers for Question
```http
DELETE /questions/:questionId/answers
```

### Voting

#### 1. Vote on Question
```http
POST /questions/:questionId/vote
Content-Type: application/json

{
  "vote": 1  // 1 for upvote, -1 for downvote
}
```

#### 2. Vote on Answer
```http
POST /answers/:answerId/vote
Content-Type: application/json

{
  "vote": 1  // 1 for upvote, -1 for downvote
}
```

## 🔧 Project Structure

```
backend-skill-checkpoint-express-server/
├── app.mjs                 # Main application file
├── routes/
│   └── questions.mjs      # Question routes
├── middlewears/
│   └── question.validation.mjs  # Input validation middleware
├── utils/
│   └── db.mjs            # Database connection
├── package.json
└── README.md
```

## 🚨 Error Handling

API จะส่ง HTTP status codes และ error messages ที่เหมาะสม:

- `200` - Success
- `201` - Created
- `400` - Bad Request (ข้อมูลไม่ถูกต้อง)
- `404` - Not Found (ไม่พบข้อมูล)
- `500` - Internal Server Error (ข้อผิดพลาดของเซิร์ฟเวอร์)

**Error Response Format:**
```json
{
  "message": "ข้อความแสดงข้อผิดพลาด"
}
```

## 🧪 Testing

### Test Server Connection
```http
GET /test
```

**Expected Response:**
```json
"Server API is working 🚀"
```

## 📝 Usage Examples

### 1. สร้างคำถามใหม่
```bash
curl -X POST http://localhost:4000/questions \
  -H "Content-Type: application/json" \
  -d '{
    "title": "วิธีใช้ Express.js?",
    "description": "ต้องการทราบวิธีการสร้าง REST API ด้วย Express.js",
    "category": "programming"
  }'
```

### 2. ค้นหาคำถามตามหมวดหมู่
```bash
curl "http://localhost:4000/questions/search?category=programming"
```

### 3. เพิ่มคำตอบ
```bash
curl -X POST http://localhost:4000/questions/1/answers \
  -H "Content-Type: application/json" \
  -d '{
    "content": "Express.js เป็น web framework สำหรับ Node.js ที่ใช้งานง่าย"
  }'
```

## 🔍 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - ตรวจสอบ PostgreSQL service ว่าทำงานอยู่
   - ตรวจสอบ connection string ใน `utils/db.mjs`
   - ตรวจสอบสิทธิ์การเข้าถึงฐานข้อมูล

2. **Port Already in Use**
   - เปลี่ยน port ใน `app.mjs` หรือ
   - หยุด process ที่ใช้ port 4000

3. **Validation Errors**
   - ตรวจสอบข้อมูลที่ส่งว่าตรงตาม schema
   - ดู error message ที่ได้รับ

## 📚 Dependencies

- `express`: Web framework
- `pg`: PostgreSQL client
- `nodemon`: Development server with auto-reload

## 🤝 Contributing

1. Fork repository
2. สร้าง feature branch
3. Commit changes
4. Push to branch
5. สร้าง Pull Request

## 📄 License

ISC License

---

**Note**: ระบบนี้ใช้ PostgreSQL เป็นฐานข้อมูล ต้องแน่ใจว่าติดตั้งและตั้งค่าเรียบร้อยแล้วก่อนใช้งาน
