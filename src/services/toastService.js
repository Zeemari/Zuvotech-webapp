import Toastify from "toastify-js";
import "toastify-js/src/toastify.css";

const baseStyle = {
  background: "#fff",
  borderRadius: "8px",
  boxShadow: "0 4px 12px 0 rgba(60, 72, 88, 0.08)",
  color: "#222",
  padding: "0",
  width: "auto",
  maxWidth: "400px",
  border: "1px solid #eaeaea",
  fontFamily: "inherit",
  fontSize: "15px",
  display: "flex",
  alignItems: "center",
  transition: "box-shadow 0.2s, transform 0.2s",
};

function toastContent({ icon, title, message }) {
  return `
    <div style='display:flex;align-items:center;padding:12px 16px;'>
      <span style='background:${icon.bg};border-radius:50%;width:32px;height:32px;display:flex;align-items:center;justify-content:center;flex-shrink:0;'>
        ${icon.svg}
      </span>
      <div style='text-align:left;flex:1;margin-left:12px;'>
        <div style='font-weight:600;font-size:15px;line-height:1.2;color:#333;'>${title}</div>
        <div style='font-size:13px;line-height:1.4;color:#666;margin-top:2px;'>${message}</div>
      </div>
    </div>
  `;
}

function showToast({ title, message, type }) {
  let icon;
  if (type === "success") {
    icon = {
      bg: "#7ED407",
      svg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>`,
    };
  } else if (type === "error") {
    icon = {
      bg: "#ff4d4f",
      svg: `<svg width='22' height='22' fill='none' stroke='white' stroke-width='3' viewBox='0 0 24 24'><path d='M6 18L18 6M6 6l12 12'/></svg>`,
    };
  } else {
    icon = {
      bg: "#1890ff",
      svg: `<svg width='22' height='22' fill='none' stroke='white' stroke-width='3' viewBox='0 0 24 24'><circle cx='12' cy='12' r='10'/><line x1='12' y1='8' x2='12' y2='12'/><circle cx='12' cy='16' r='1'/></svg>`,
    };
  }

  const toast = Toastify({
    text: toastContent({ icon, title, message }),
    duration: 4000,
    close: false,
    gravity: "top",
    position: "center",
    stopOnFocus: true,
    backgroundColor: "#fff",
    className: `toast-${type} toastify-material`,
    escapeMarkup: false,
    style: {
      ...baseStyle,
      borderBottom:
        type === "success"
          ? "3px solid #7ED407"
          : type === "error"
          ? "3px solid #ff4d4f"
          : "3px solid #1890ff",
    },
    onClick: function () {
      // Optional: handle toast click logic
    },
  });

  // Add ARIA attributes for accessibility
  setTimeout(() => {
    const el = document.querySelector(".toastify-material:last-child");
    if (el) {
      el.setAttribute("role", "alert");
      el.setAttribute("aria-live", "assertive");
      el.style.animation = "toastify-fadein 0.3s cubic-bezier(.4,0,.2,1)";
    }
  }, 10);

  toast.showToast();
}

export function showSuccessToast(message = "Action successfully completed") {
  showToast({ title: "Successful", message, type: "success" });
}

export function showErrorToast(message) {
  showToast({ title: "Error", message, type: "error" });
}

export function showInfoToast(message) {
  showToast({ title: "Info", message, type: "info" });
}

// Add fade/slide animation and progress bar style
const style = document.createElement("style");
style.innerHTML = `
.toastify-material {
  animation: toastify-fadein 0.3s cubic-bezier(.4,0,.2,1);
  border-radius: 8px !important;
}
@keyframes toastify-fadein {
  from { opacity: 0; transform: translateY(-16px); }
  to { opacity: 1; transform: translateY(0); }
}
.toast-success::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  height: 3px;
  width: 100%;
  background: linear-gradient(to right, #7ED407, #7ED407);
  background-size: 200% 100%;
  animation: progress 4s linear forwards;
}
@keyframes progress {
  0% { width: 100%; }
  100% { width: 0%; }
}
`;
document.head.appendChild(style);
