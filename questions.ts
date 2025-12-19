
import { Question } from './types';

export const questions: Question[] = [
  {
    id: 1,
    text: "ما هو ناتج تنفيذ الكود التالي؟ (انتبه للمقارنة)",
    code: `let x = 8;\nif (x > 5) {\n  x = x + 2;\n}\nconsole.log(x);`,
    options: ["8", "10", "6", "undefined"],
    correctAnswer: "10"
  },
  {
    id: 2,
    text: "حلل الكود التالي واكتشف قيمة المتغير num النهائية:",
    code: `let num = 3;\nif (num >= 5) {\n  num = num * 2;\n} else {\n  num = num + 5;\n}\nconsole.log(num);`,
    options: ["3", "6", "8", "10"],
    correctAnswer: "8"
  },
  {
    id: 3,
    text: "ما هي الرسالة التي ستظهر في شاشة الكونسول؟",
    code: `let grade = 70;\nif (grade >= 90) {\n  console.log("A");\n} else if (grade >= 75) {\n  console.log("B");\n} else {\n  console.log("C");\n}`,
    options: ["A", "B", "C", "لا شيء"],
    correctAnswer: "C"
  },
  {
    id: 4,
    text: "ما هو المخرجات المتوقعة لهذا الشرط؟",
    code: `let temp = 25;\nif (temp > 30) {\n  console.log("Hot");\n} else {\n  console.log("Warm");\n}`,
    options: ["Hot", "Warm", "25", "30"],
    correctAnswer: "Warm"
  },
  {
    id: 5,
    text: "ماذا ترجع الدالة الرياضية Math.round في هذه الحالة؟",
    code: `let x = Math.round(4.6);\nconsole.log(x);`,
    options: ["4", "5", "4.6", "خطأ"],
    correctAnswer: "5"
  },
  {
    id: 6,
    text: "انتبه لنوع البيانات! ما هي النتيجة؟",
    code: `let x = 10;\nif (x === "10") {\n  console.log("Same");\n} else {\n  console.log("Not same");\n}`,
    options: ["Same", "Not same", "خطأ", "undefined"],
    correctAnswer: "Not same"
  },
  {
    id: 7,
    text: "احسب ناتج استدعاء الدالة التالية:",
    code: `function calc(n1, n2) {\n  let total = n1 + n2 + 5;\n  return total;\n}\nlet result = calc(10, 10);\nconsole.log(result);`,
    options: ["20", "25", "15", "30"],
    correctAnswer: "25"
  },
  {
    id: 8,
    text: "ما هي القيمة النهائية لـ num؟",
    code: `let num = 2000;\nif (num > 1000) {\n  num = num + 22;\n}\nconsole.log(num);`,
    options: ["2022", "1000", "2000", "1022"],
    correctAnswer: "2022"
  },
  {
    id: 9,
    text: "ماذا يطبع الكود التالي في حالة كان الشرط خاطئاً؟",
    code: `let x = 2;\nif (x > 5) {\n  console.log("Hello");\n} else {\n  console.log("Bye");\n}`,
    options: ["Hello", "Bye", "لا يظهر شيء", "undefined"],
    correctAnswer: "Bye"
  },
  {
    id: 10,
    text: "ما هو مجموع عناصر المصفوفة بعد انتهاء الحلقة؟",
    code: `let nums = [10, 20, 30, 40];\nlet total = 0;\nfor (let i = 0; i < nums.length; i++) {\n  total = total + nums[i];\n}\nconsole.log(total);`,
    options: ["60", "90", "100", "undefined"],
    correctAnswer: "100"
  },
  {
    id: 11,
    text: "سؤال التحدي: ما هي القيمة النهائية لـ y؟",
    code: `let x = 5;\nlet y = 10;\nx++;\nif (x === 6) {\n  y += x;\n}\nconsole.log(y);`,
    options: ["10", "15", "16", "21"],
    correctAnswer: "16"
  }
];
