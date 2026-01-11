// features/auth/hooks/useSignInForm.ts
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { signInSchema, SignInSchemaType } from "../schemas/signIn.schema";
import { useAuth } from "./useAuth";

export const useSignInForm = () => {
    console.log("re-render: useSignInForm");
    const [showPassword, setShowPassword] = useState(false);
    const [isRemembered, setIsRemembered] = useState(false);
    const { login, isLoggingIn } = useAuth();

    // 1. Setup Form với Zod Resolver
    const form = useForm<SignInSchemaType>({
        mode: "all",
        resolver: zodResolver(signInSchema), // Dùng schema đã định nghĩa
        defaultValues: { email: "", password: "" },
    });

    const { formState: { errors, touchedFields, dirtyFields }, handleSubmit } = form;

    // 2. Helper tính toán trạng thái (Logic tập trung tại một chỗ)
    const getFieldStatus = (fieldName: keyof SignInSchemaType) => {
        const error = errors[fieldName];
        const isTouched = touchedFields[fieldName];
        const isDirty = dirtyFields[fieldName];

        // Logic: Có lỗi thì báo lỗi
        const hasError = !!error;
        // Logic: Success khi (Không lỗi) VÀ (Đã tương tác: blur hoặc gõ)
        const isSuccess = !hasError && (isTouched || isDirty);

        return {
            error: hasError,
            success: isSuccess,
            message: error?.message, // Message lỗi nếu có
        };
    };

    // 3. Submit Handler
    const onSubmit = (data: SignInSchemaType) => {
        // Transform data (nối chuỗi @gmail.com) tại đây
        login({ ...data, email: `${data.email}@gmail.com` });
    };

    return {
        form: {
            ...form,
            submit: handleSubmit(onSubmit),
            getFieldStatus, // Export hàm này cho UI dùng
        },
        state: { showPassword, isRemembered, isLoggingIn },
        actions: {
            togglePassword: () => setShowPassword((prev) => !prev),
            toggleRemember: () => setIsRemembered((prev) => !prev),
        },
    };
};