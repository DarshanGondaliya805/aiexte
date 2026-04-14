import type { User } from "./user";

// 🔁 MOCK DATA (Replace with API later)
let mockUser: User = {
  name: "",
  email: "",
  phone: "",
  role: "Subscription User/admin",
  photo: "",
  companyName: "",
  companyUrl: "",
};

// ✅ GET PROFILE
export const getProfile = async (): Promise<User> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockUser), 500);
  });
};

// ✅ UPDATE PROFILE
export const updateProfile = async (data: User): Promise<User> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      mockUser = { ...data };
      resolve(mockUser);
    }, 500);
  });
};

// ✅ UPLOAD AVATAR
export const uploadAvatar = async (file: File): Promise<string> => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      resolve(reader.result as string);
    };
    reader.readAsDataURL(file);
  });
};