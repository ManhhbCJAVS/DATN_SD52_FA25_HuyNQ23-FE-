import { EyeClosedIcon, EyeIcon } from "lucide-react"; // Giả định đường dẫn icon
import { useState } from "react";
import ComponentCard from "../../common/ComponentCard";
import Label from "../Label";
import Input from "../input/InputField"; // Import component InputField gốc

export default function TemplateInputField() {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="grid grid-cols-1 gap-9 sm:grid-cols-2">

            {/* CỘT 1: CÁC TRẠNG THÁI CƠ BẢN (STATES) */}
            <ComponentCard title="Input States & Validation">
                <div className="space-y-6">

                    {/* 1. Default State */}
                    <div>
                        <Label htmlFor="input-default">Default Input</Label>
                        <Input
                            id="input-default"
                            type="text"
                            placeholder="Nhập văn bản bình thường..."
                        />
                    </div>

                    {/* 2. Success State */}
                    <div>
                        <Label htmlFor="input-success">Success State</Label>
                        <Input
                            id="input-success"
                            type="text"
                            placeholder="user@example.com"
                            value="valid-email@gmail.com"
                            success={true} // Kích hoạt viền xanh
                            hint="Email hợp lệ! Bạn có thể tiếp tục." // Hint màu xanh
                            onChange={() => { }}
                        />
                    </div>

                    {/* 3. Error State */}
                    <div>
                        <Label htmlFor="input-error">Error State</Label>
                        <Input
                            id="input-error"
                            type="text"
                            placeholder="user@example.com"
                            error={true} // Kích hoạt viền đỏ
                            hint="Vui lòng nhập đúng định dạng email." // Hint màu đỏ
                        />
                    </div>

                    {/* 4. Disabled State */}
                    <div>
                        <Label htmlFor="input-disabled">Disabled State</Label>
                        <Input
                            id="input-disabled"
                            type="text"
                            placeholder="Bạn không thể nhập ở đây..."
                            disabled={true} // Kích hoạt trạng thái vô hiệu hóa
                            value="Dữ liệu chỉ đọc"
                            hint="Trường này đã bị khóa."
                        />
                    </div>
                </div>
            </ComponentCard>

            {/* CỘT 2: CÁC LOẠI DỮ LIỆU & BIẾN THỂ (TYPES & VARIANTS) */}
            <ComponentCard title="Input Types & Variants">
                <div className="space-y-6">

                    {/* 5. Number Input (Demo props: step, min, max) */}
                    <div>
                        <Label htmlFor="input-number">Number Input (Step & Min/Max)</Label>
                        <Input
                            id="input-number"
                            type="number"
                            placeholder="0.00"
                            step={0.5} // Bước nhảy là 0.5
                            min="0"    // Giá trị nhỏ nhất
                            max="10"   // Giá trị lớn nhất
                            hint="Nhập số từ 0 đến 10, bước nhảy 0.5"
                        />
                    </div>

                    {/* 6. Password Input (Left Icon + Right Toggle) */}
                    <div>
                        <Label htmlFor="input-password">
                            Password <span className="text-error-500">*</span>{" "}
                        </Label>
                        <div className="relative text-gray-500 focus-within:text-brand-600 dark:text-gray-400 dark:focus-within:text-brand-400">

                            {/* LEFT ICON: Lock */}
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                <svg
                                    width="20" height="20" viewBox="0 0 24 24" fill="none"
                                    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                                >
                                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                </svg>
                            </span>

                            {/* INPUT FIELD */}
                            <Input
                                id="input-password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Nhập mật khẩu..."
                                // pl-11: Chừa chỗ cho Icon Lock (Trái)
                                // pr-11: Chừa chỗ cho Icon Mắt (Phải)
                                className="pl-11 pr-11"
                            />

                            {/* RIGHT ACTION: Toggle Password */}
                            <button
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:text-gray-400 focus:outline-none"
                                type="button"
                            >
                                {showPassword ? (
                                    <EyeIcon className="size-5" />
                                ) : (
                                    <EyeClosedIcon className="size-5" />
                                )}
                            </button>
                        </div>
                    </div>

                    {/* 7. Input Gmail (Icon Left + Suffix Right) */}
                    <div>
                        <Label htmlFor="input-gmail">Email <span className="text-error-500">*</span>{" "}</Label>
                        <div className="relative text-gray-500 focus-within:text-brand-600 dark:text-gray-400 dark:focus-within:text-brand-400">

                            {/* LEFT ICON: Gmail/Envelope */}
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                <svg
                                    width="20" height="20" viewBox="0 0 24 24" fill="none"
                                    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                                >
                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                    <polyline points="22,6 12,13 2,6" />
                                </svg>
                            </span>

                            {/* INPUT FIELD */}
                            <Input
                                id="input-gmail"
                                type="text"
                                placeholder="username"
                                // pl-11: Chừa chỗ cho Icon bên trái
                                // pr-28: Chừa chỗ cho đuôi @gmail.com bên phải (khoảng 110px)
                                className="pl-11 pr-28"
                            />

                            {/* RIGHT SUFFIX: @gmail.com */}
                            {/* pointer-events-none: Giúp khi click vào chữ này vẫn focus vào input */}
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 select-none pointer-events-none font-medium">
                                @gmail.com
                            </span>
                        </div>
                    </div>

                    {/* 8. Date & Time */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="input-date">Date</Label>
                            <Input type="date" id="input-date" />
                        </div>
                        <div>
                            <Label htmlFor="input-time">Time</Label>
                            <Input type="time" id="input-time" />
                        </div>
                    </div>

                </div>
            </ComponentCard>
        </div>
    );
}