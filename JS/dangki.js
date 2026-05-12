import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signOut,
  updateProfile,
} from "https://www.gstatic.com/firebasejs/10.11.0/firebase-auth.js";

import {
  doc,
  setDoc,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/10.11.0/firebase-firestore.js";

import { auth, db } from "./app.js";

// DOM
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("register-form");
  if (!form) return console.log("Không tìm thấy form #register-form");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const username = form.username.value.trim();
    const email = form.email.value.trim();
    const password = form.password.value;

    try {
      // 1. Tạo user bằng Firebase authentication
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );
      const user = userCredential.user;
      // 2. Cập nhật tên hiển thị
      await updateProfile(user, {
        displayName: username,
      });

      // 3. Lưu user vào Firestore
      await setDoc(doc(db, "user", user.uid), {
        username: username,
        email: email,
        createdAt: serverTimestamp(),
      });

      // 4. Gửi email xấc thực
      await sendEmailVerification(user);
      alert("Đăng kí thành công! Vui lòng kiểm tra Email để xác thực.");
      window.location.href = "dangnhap.html";
    } catch (error) {
      console.error("Lỗi đăng kí:", error);

      let message = "Đăng kí thất bại !";
      if (error.code === "auth/email-already-in-user") {
        message = "Email đã được sử dụng.";
      } else if (error.code === "auth/weak-password") {
        message = "Mật khẩu quá yếu!";
      }
      alert(message);
    }
  });
});
