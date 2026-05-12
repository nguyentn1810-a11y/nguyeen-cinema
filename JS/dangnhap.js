import { 
  signInWithEmailAndPassword, 
  onAuthStateChanged 
} from "https://www.gstatic.com/firebasejs/10.11.0/firebase-auth.js";

import { 
  doc, 
  getDoc 
} from "https://www.gstatic.com/firebasejs/10.11.0/firebase-firestore.js";

import { auth, db } from "./app.js";

async function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    try {
        // đăng nhập
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // lấy dữ liệu firestore
        const userDoc = await getDoc(doc(db, "user", user.uid));

        if (userDoc.exists()) {
            const data = userDoc.data();
            alert(`Chào mừng ${data.username}!`);
            
            // lưu tạm
            localStorage.setItem("username", data.username);
        }

        // chuyển trang
        window.location.href = "index.html";

    } catch (error) {
        alert("Sai email hoặc mật khẩu!");
    }
}

// Kiểm tra trạng thái đăng nhập khi tải trang
function checkAuth() {
    onAuthStateChanged(auth, (user) => {
        if (user) {
            console.log("User hiện tại:", user.email);
            // Nếu đã đăng nhập mà cố tình vào trang dangnhap.html thì đẩy về index
            if (window.location.pathname.includes("dangnhap.html")) {
                // window.location.href = "index.html"; 
            }
        }
    });
}

// Lắng nghe sự kiện submit form
document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("login-form");
    if (loginForm) {
        loginForm.addEventListener("submit", handleLogin);
    }
    checkAuth();
});

async function handleLogin(e) {
    e.preventDefault(); // Ngăn trang web tải lại mặc định
    
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    try {
        // 1. Thực hiện đăng nhập
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // 2. Lấy thông tin từ Firestore (như bạn đã yêu cầu ở bước trước)
        const userDoc = await getDoc(doc(db, "user", user.uid));
        if (userDoc.exists()) {
            console.log("Chào mừng:", userDoc.data().username);
        }

        // 3. CHUYỂN TRANG
        // Sau khi mọi thứ thành công, dòng này sẽ đẩy người dùng về trang chủ
        window.location.href = "index.html"; 

    } catch (error) {
        console.error("Lỗi:", error);
        alert("Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin!");
    }
}