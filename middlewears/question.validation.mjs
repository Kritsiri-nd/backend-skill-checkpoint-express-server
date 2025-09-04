export const validationQuestionData = (req, res, next) => {
  if (!req.body.title) {
    return res.status(400).json({
      message: "กรุณาใส่หัวข้อ",
    });
  }
  if (!req.body.description) {
    return res.status(400).json({
      message: "กรุณาใส่คำอธิบาย",
    });
  }
  if (!req.body.category) {
    return res.status(400).json({
      message:
        "กรุณาใส่หมวดหมู่กำกับ เช่น Software, Food, Travel, Science, Etc.",
    });
  }
  next();
};

export const validationAnswerLength = (req, res, next) => {
  if (req.body.content.length > 300) {   
    return res.status(400).json({
      message: "กรุณาใส่ข้อความได้ไม่เกิน 300 ตัวอักษร",
    });
  }
  next();
};
