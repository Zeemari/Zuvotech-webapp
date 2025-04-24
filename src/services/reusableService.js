import Swal from "sweetalert2";

export const showLoadingAlert = (message = "") => {
  Swal.fire({
    title: "Loading!",
    icon: "info",
    text: message,
    allowOutsideClick: false,
    showConfirmButton: false,
    didOpen: () => {
      Swal.showLoading();
    },
  });
};

export const showSuccessAlert = (message = "") => {
  return Swal.fire({
    icon: "success",
    title: "Welcome back",
    text: message,
    allowOutsideClick: false,
    allowEscapeKey: false,  
    confirmButtonText: "OK",
    customClass: {
      confirmButton: "bg-green text-black font-bold px-4 py-2 rounded hover:bg-green-500"
    },
    showConfirmButton: true,
    timer: null 
  });  
};

export const showLoaderAlert = (message = "") => {
  return Swal.fire({
    title: "Loading!",
    text: message,
    icon: "info",
    confirmButtonColor: "#7ED407",
    customClass: {
      confirmButton: "bg-green text-black font-bold px-4 py-2 rounded hover:bg-green-500"
    },
    showConfirmButton: false,
    timer: null,
    willOpen: () => {
      Swal.showLoading();
    },
  });
};

export const showErrorAlert = (message = "") => {
  return Swal.fire({
    icon: "error",
    title: "Error",
    text: message,
    allowOutsideClick: false,
    allowEscapeKey: false,
    confirmButtonText: "OK",
    confirmButtonColor: "#7ED407",
    customClass: {
      confirmButton: "bg-green text-black font-bold px-4 py-2 rounded hover:bg-green-500"
    },
    showConfirmButton: true,
    timer: null
  });
};

export const showInfoAlert = (message = "") => {
  return Swal.fire({
    title: "Info!",
    icon: "info",
    text: message,
    confirmButtonColor: "#57aedd",
    customClass: {
      confirmButton: "bg-green text-black font-bold px-4 py-2 rounded hover:bg-green-500"
    },
    showConfirmButton: true,
    timer: null
  });
};
