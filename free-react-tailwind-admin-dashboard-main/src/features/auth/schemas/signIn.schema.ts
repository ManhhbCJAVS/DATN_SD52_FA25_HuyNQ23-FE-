// features/auth/schemas/signIn.schema.ts
// Schema (Bản thiết kế)
import { z } from "zod";
// export const signInSchema = z.object({ ... });
export const signInSchema = z.object({
    email: z
        .string() // Quy định String. 
        .min(1, "Vui lòng nhập email") // = required: true
        .refine((val) => !val.includes("@"), {
            message: "Chỉ nhập tên người dùng, không bao gồm @gmail.com",
        })
        .regex(/^[a-zA-Z0-9.]+$/, "Chỉ cho phép chữ, số và dấu chấm (không chứa khoảng trắng)")
        .min(6, "Email phải có tối thiểu 6 ký tự")
        .max(30, "Email không được quá 30 ký tự"),
    password: z
        .string()
        .min(1, "Vui lòng nhập mật khẩu")
        .refine((val) => !val.includes(" "), {
            message: "Mật khẩu không được chứa khoảng trắng",
        })
        .min(6, "Mật khẩu phải có ít nhất 6 ký tự")
        .max(15, "Mật khẩu không được quá 15 ký tự"),
});

// Tự động tạo kiểu dữ liệu từ Schema (không cần viết interface thủ công)
export type SignInSchemaType = z.infer<typeof signInSchema>;