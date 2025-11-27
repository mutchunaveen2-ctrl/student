import React, { useState, useMemo } from "react";
import { FaUserGraduate, FaChalkboardTeacher, FaArrowRight, FaArrowLeft, FaCheckCircle } from "react-icons/fa";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const salesCourses = [
    "Sales Fundamentals",
    "Digital & Online Sales",
    "Retail & Tele Sales",
    "B2B / Corporate Sales",
    "Negotiation & Closing Deals",
    "CRM Tools (Salesforce / HubSpot)",
    "Body Language & Communication",
    "Customer Relationship Management",
];

const craCourses = [
    "Clinical Trial Fundamentals",
    "Good Clinical Practice (GCP)",
    "Pharmacovigilance",
    "Clinical Data Management",
    "Regulatory Affairs",
    "Biostatistics Basics",
    "Medical Documentation",
    "Research Ethics",
];

const studyStatuses = [
    "Intermediate",
    "Diploma",
    "UG",
    "PG",
    "BTech",
    "Other",
];

const branches = [
    "CSE",
    "ECE",
    "EEE",
    "Mechanical",
    "Civil",
    "IT",
    "Biotech",
    "Pharmacy",
    "Management",
    "Other",
];

const yearsOfStudy = ["1st Year", "2nd Year", "3rd Year", "4th Year", "5th Year"];

const educationOptions = [
    "Bachelors",
    "Masters",
    "PhD",
    "Diploma",
    "Other",
];

const experienceOptions = [
    "0-1 years",
    "1-3 years",
    "3-5 years",
    "5-10 years",
    "10+ years",
];

const languagesOptions = [
    "English",
    "Hindi",
    "Telugu",
    "Tamil",
    "Kannada",
    "Malayalam",
    "Marathi",
    "Other",
];

const MultiRoleRegistration = () => {
    const [currentView, setCurrentView] = useState("landing"); // landing, student, teacher
    const [role, setRole] = useState(null);

    // Shared UI states
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // Student form state
    const [studentStep, setStudentStep] = useState(1);
    const [studentData, setStudentData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
        phone: "",
        currentStatus: "",
        branch: "",
        studyYear: "",
        schoolCollege: "",
        city: "",
        programInterest: "",
        salesSelections: [],
        craSelections: [],
        guardianName: "",
        guardianPhone: "",
        agreeTerms: false,
    });

    // Teacher form state
    const [teacherStep, setTeacherStep] = useState(1);
    const [teacherData, setTeacherData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
        phone: "",
        city: "",
        highestEducation: "",
        experienceRange: "",
        institution: "",
        subjectExpertise: "",
        linkedin: "",
        experiencePdfUrl: "",
        teachingMode: "",
        availability: "",
        expectedHourlyRate: "",
        languages: [],
        bio: "",
        agreeTerms: false,
    });

    // Steps config definitions

    const studentSteps = [
        {
            id: 1,
            title: "Basic Details",
            fields: [
                { name: "firstName", label: "First Name", required: true },
                { name: "lastName", label: "Last Name", required: true },
                { name: "email", label: "Email", required: true },
                { name: "password", label: "Password", required: true },
                { name: "confirmPassword", label: "Confirm Password", required: true },
            ],
        },
        {
            id: 2,
            title: "Academic Details",
            fields: [
                { name: "phone", label: "Phone Number", required: true },
                { name: "currentStatus", label: "Current Studying Status", required: true },
                { name: "branch", label: "Branch (if UG/PG)", required: false },
                { name: "studyYear", label: "Year of Study (if UG/PG)", required: false },
                { name: "schoolCollege", label: "School / College Name", required: true },
            ],
        },
        {
            id: 3,
            title: "Program Interests",
            fields: [
                { name: "city", label: "City", required: true },
                { name: "programInterest", label: "Program Interested In", required: true },
                { name: "guardianName", label: "Guardian Name", required: true },
                { name: "guardianPhone", label: "Guardian Phone", required: true },
            ],
        },
        {
            id: 4,
            title: "Review & Confirm",
            fields: [],
        },
    ];

    const teacherSteps = [
        {
            id: 1,
            title: "Basic Details",
            fields: [
                { name: "firstName", label: "First Name", required: true },
                { name: "lastName", label: "Last Name", required: true },
                { name: "email", label: "Email", required: true },
                { name: "password", label: "Password", required: true },
                { name: "confirmPassword", label: "Confirm Password", required: true },
            ],
        },
        {
            id: 2,
            title: "Professional Profile",
            fields: [
                { name: "phone", label: "Phone Number", required: true },
                { name: "city", label: "City", required: true },
                { name: "highestEducation", label: "Highest Education", required: true },
                { name: "experienceRange", label: "Total Experience", required: true },
                { name: "institution", label: "Current / Last Institution", required: true },
            ],
        },
        {
            id: 3,
            title: "Teaching Details",
            fields: [
                { name: "subjectExpertise", label: "Subject Expertise", required: true },
                { name: "linkedin", label: "LinkedIn Profile URL", required: false },
                { name: "experiencePdfUrl", label: "Experience PDF URL", required: false },
                { name: "teachingMode", label: "Preferred Mode", required: true },
                { name: "availability", label: "Availability (Days & Time)", required: true },
            ],
        },
        {
            id: 4,
            title: "Languages & Review",
            fields: [],
        },
    ];

    // Helpers for validation, toggle etc.

    const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const validatePassword = (pwd) => ({
        length: pwd.length >= 8,
        uppercase: /[A-Z]/.test(pwd),
        lowercase: /[a-z]/.test(pwd),
        number: /[0-9]/.test(pwd),
        special: /[!@#$%^&*]/.test(pwd),
    });

    const validateUrl = (url) => {
        if (!url) return true;
        try {
            new URL(url);
            return true;
        } catch {
            return false;
        }
    };

    const emailAndPasswordValidation = (data, role) => {
        if (!data.firstName.trim() || !data.lastName.trim() || !data.email.trim()) {
            toast.error(`${role}: Please fill all required basic details`);
            return false;
        }
        if (!validateEmail(data.email)) {
            toast.error(`${role}: Please enter a valid email address`);
            return false;
        }
        const pwdChecks = validatePassword(data.password);
        if (!Object.values(pwdChecks).every(Boolean)) {
            toast.error(`${role}: Password must be 8+ chars and include uppercase, lowercase, number & special char`);
            return false;
        }
        if (data.password !== data.confirmPassword) {
            toast.error(`${role}: Passwords do not match`);
            return false;
        }
        return true;
    };

    const validatePhone = (phone) => /^[0-9]{8,15}$/.test(phone);

    const validateStep = (data, stepNumber, config, role) => {
        // Basic required fields and password/email validations on step 1 handled separately
        if (stepNumber === 1) {
            return emailAndPasswordValidation(data, role);
        }
        for (const f of config.fields) {
            if (f.required) {
                const v = data[f.name];
                if (!v || (typeof v === "string" && v.trim().length === 0)) {
                    toast.error(`${role}: Please fill ${f.label}`);
                    return false;
                }
            }
        }
        if ("phone" in data && !validatePhone(data.phone)) {
            toast.error(`${role}: Enter a valid phone number (8-15 digits)`);
            return false;
        }
        if ("guardianPhone" in data && data.guardianPhone && !validatePhone(data.guardianPhone)) {
            toast.error(`${role}: Enter a valid guardian phone number (8-15 digits)`);
            return false;
        }
        if ("linkedin" in data && !validateUrl(data.linkedin)) {
            toast.error(`${role}: Enter a valid LinkedIn URL`);
            return false;
        }
        if ("experiencePdfUrl" in data && !validateUrl(data.experiencePdfUrl)) {
            toast.error(`${role}: Enter a valid Experience PDF URL`);
            return false;
        }
        // Additional conditional checks for student branch and studyYear
        if (role === "Student" && stepNumber === 2) {
            if (["UG", "PG", "BTech"].includes(data.currentStatus)) {
                if (!data.branch.trim() || !data.studyYear.trim()) {
                    toast.error(`${role}: Please select branch & year if UG/PG/BTech`);
                    return false;
                }
            }
        }
        if (role === "Teacher" && stepNumber === 4) {
            if (!data.languages.length) {
                toast.error(`${role}: Select at least one language`);
                return false;
            }
            if (!data.bio.trim()) {
                toast.error(`${role}: Please add a short bio`);
                return false;
            }
        }
        return true;
    };

    const toggleArrayField = (fieldName, value, setter, currentArray) => {
        const exists = currentArray.includes(value);
        if (exists) {
            setter(currentArray.filter((v) => v !== value));
        } else {
            setter([...currentArray, value]);
        }
    };

    // Progress bar helper
    const calcProgress = (step, totalSteps) => Math.round(((step - 1) / (totalSteps - 1)) * 100);

    // Handle navigation and form updates per role

    // Student handlers
    const studentStepConfig = studentSteps.find((s) => s.id === studentStep);
    const studentTotalSteps = studentSteps.length;

    const onStudentNext = () => {
        if (!validateStep(studentData, studentStep, studentStepConfig, "Student")) return;
        if (studentStep < studentTotalSteps) setStudentStep(studentStep + 1);
    };
    const onStudentPrev = () => {
        if (studentStep > 1) setStudentStep(studentStep - 1);
    };
    const onStudentSubmit = () => {
        if (!studentData.agreeTerms) {
            toast.error("Student: You must accept terms and conditions");
            return;
        }
        toast.success("Student registration ready to submit");
    };

    // Teacher handlers
    const teacherStepConfig = teacherSteps.find((s) => s.id === teacherStep);
    const teacherTotalSteps = teacherSteps.length;

    const onTeacherNext = () => {
        if (!validateStep(teacherData, teacherStep, teacherStepConfig, "Teacher")) return;
        if (teacherStep < teacherTotalSteps) setTeacherStep(teacherStep + 1);
    };
    const onTeacherPrev = () => {
        if (teacherStep > 1) setTeacherStep(teacherStep - 1);
    };
    const onTeacherSubmit = () => {
        if (!teacherData.agreeTerms) {
            toast.error("Teacher: You must accept terms and conditions");
            return;
        }
        toast.success("Teacher registration ready to submit");
    };

    // Render helpers for progress bar and step fields

    const renderProgressBar = (step, totalSteps) => {
        const progress = calcProgress(step, totalSteps);
        return (
            <div className="mt-4 w-full">
                <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                    <div
                        className={`h-full rounded-full transition-all duration-300 ${role === "Student"
                                ? "bg-gradient-to-r from-indigo-500 to-blue-500"
                                : "bg-gradient-to-r from-emerald-500 to-teal-500"
                            }`}
                        style={{ width: `${progress}%` }}
                    />
                </div>
                <div className="mt-1 flex justify-between text-xs text-gray-500">
                    <span>{role === "Student" ? studentStepConfig?.title : teacherStepConfig?.title}</span>
                    <span>{progress}%</span>
                </div>
            </div>
        );
    };

    // Render Confirm Password input with single eye icon
    const renderPasswordInput = (value, setValue, show, toggleShow, label) => (
        <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">
                {label}
                <span className="text-red-500">*</span>
            </label>
            <div className="relative">
                <input
                    type={show ? "text" : "password"}
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                />
                <button
                    type="button"
                    onClick={toggleShow}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                    {show ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                </button>
            </div>
        </div>
    );

    // Student Step Fields
    const renderStudentFields = () => {
        switch (studentStep) {
            case 1:
                return (
                    <div className="space-y-4 mt-6">
                        {["firstName", "lastName", "email"].map((field) => (
                            <div key={field} className="flex flex-col gap-1">
                                <label className="text-sm font-medium text-gray-700">
                                    {field === "firstName" ? "First Name" : field === "lastName" ? "Last Name" : "Email"}
                                    <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type={field === "email" ? "email" : "text"}
                                    value={studentData[field]}
                                    onChange={(e) => setStudentData((p) => ({ ...p, [field]: e.target.value }))}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                                />
                            </div>
                        ))}
                        {renderPasswordInput(
                            studentData.password,
                            (v) => setStudentData((p) => ({ ...p, password: v })),
                            showPassword,
                            () => setShowPassword((p) => !p),
                            "Password"
                        )}
                        {renderPasswordInput(
                            studentData.confirmPassword,
                            (v) => setStudentData((p) => ({ ...p, confirmPassword: v })),
                            showConfirmPassword,
                            () => setShowConfirmPassword((p) => !p),
                            "Confirm Password"
                        )}
                        {studentData.password && (
                            <p className="text-xs text-gray-500 mt-1">
                                Use 8+ chars with uppercase, lowercase, number and special character.
                            </p>
                        )}
                    </div>
                );
            case 2:
                return (
                    <div className="space-y-4 mt-6">
                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-medium text-gray-700">
                                Phone Number<span className="text-red-500">*</span>
                            </label>
                            <input
                                value={studentData.phone}
                                onChange={(e) => setStudentData((p) => ({ ...p, phone: e.target.value }))}
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-medium text-gray-700">
                                Current Studying Status<span className="text-red-500">*</span>
                            </label>
                            <select
                                value={studentData.currentStatus}
                                onChange={(e) => setStudentData((p) => ({ ...p, currentStatus: e.target.value }))}
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm bg-white"
                            >
                                <option value="">Select status</option>
                                {studyStatuses.map((s) => (
                                    <option key={s} value={s}>
                                        {s}
                                    </option>
                                ))}
                            </select>
                        </div>
                        {["UG", "PG", "BTech"].includes(studentData.currentStatus) && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="flex flex-col gap-1">
                                    <label className="text-sm font-medium text-gray-700">
                                        Branch<span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        value={studentData.branch}
                                        onChange={(e) => setStudentData((p) => ({ ...p, branch: e.target.value }))}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm bg-white"
                                    >
                                        <option value="">Select branch</option>
                                        {branches.map((b) => (
                                            <option key={b} value={b}>
                                                {b}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <label className="text-sm font-medium text-gray-700">
                                        Year of Study<span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        value={studentData.studyYear}
                                        onChange={(e) => setStudentData((p) => ({ ...p, studyYear: e.target.value }))}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm bg-white"
                                    >
                                        <option value="">Select year</option>
                                        {yearsOfStudy.map((y) => (
                                            <option key={y} value={y}>
                                                {y}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        )}
                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-medium text-gray-700">
                                School / College Name<span className="text-red-500">*</span>
                            </label>
                            <input
                                value={studentData.schoolCollege}
                                onChange={(e) => setStudentData((p) => ({ ...p, schoolCollege: e.target.value }))}
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                            />
                        </div>
                    </div>
                );
            case 3:
                return (
                    <div className="space-y-4 mt-6">
                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-medium text-gray-700">
                                City<span className="text-red-500">*</span>
                            </label>
                            <input
                                value={studentData.city}
                                onChange={(e) => setStudentData((p) => ({ ...p, city: e.target.value }))}
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-medium text-gray-700">
                                Program Interested In<span className="text-red-500">*</span>
                            </label>
                            <select
                                value={studentData.programInterest}
                                onChange={(e) => setStudentData((p) => ({ ...p, programInterest: e.target.value }))}
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm bg-white"
                            >
                                <option value="">Select program</option>
                                <option value="Sales Courses">Sales Courses</option>
                                <option value="CRA / Clinical Research Courses">CRA / Clinical Research Courses</option>
                                <option value="Both Sales and CRA">Both Sales and CRA</option>
                            </select>
                        </div>

                        {(studentData.programInterest === "Sales Courses" || studentData.programInterest === "Both Sales and CRA") && (
                            <div>
                                <p className="text-sm font-semibold text-gray-800 mb-2">Sales Courses (select any)</p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                    {salesCourses.map((course) => (
                                        <label
                                            key={course}
                                            className="flex items-center gap-2 text-xs border border-gray-200 rounded-lg px-3 py-2 cursor-pointer hover:bg-gray-50"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={studentData.salesSelections.includes(course)}
                                                onChange={() => toggleArrayField("salesSelections", course, (v) => setStudentData((p) => ({ ...p, salesSelections: v })), studentData.salesSelections)}
                                                className="w-4 h-4 text-indigo-600 rounded border-gray-300"
                                            />
                                            <span className="text-gray-700">{course}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        )}

                        {(studentData.programInterest === "CRA / Clinical Research Courses" || studentData.programInterest === "Both Sales and CRA") && (
                            <div className="mt-4">
                                <p className="text-sm font-semibold text-gray-800 mb-2">CRA / Clinical Research Courses (select any)</p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                    {craCourses.map((course) => (
                                        <label
                                            key={course}
                                            className="flex items-center gap-2 text-xs border border-gray-200 rounded-lg px-3 py-2 cursor-pointer hover:bg-gray-50"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={studentData.craSelections.includes(course)}
                                                onChange={() => toggleArrayField("craSelections", course, (v) => setStudentData((p) => ({ ...p, craSelections: v })), studentData.craSelections)}
                                                className="w-4 h-4 text-indigo-600 rounded border-gray-300"
                                            />
                                            <span className="text-gray-700">{course}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                            <div className="flex flex-col gap-1">
                                <label className="text-sm font-medium text-gray-700">
                                    Guardian Name<span className="text-red-500">*</span>
                                </label>
                                <input
                                    value={studentData.guardianName}
                                    onChange={(e) => setStudentData((p) => ({ ...p, guardianName: e.target.value }))}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                                />
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="text-sm font-medium text-gray-700">
                                    Guardian Phone<span className="text-red-500">*</span>
                                </label>
                                <input
                                    value={studentData.guardianPhone}
                                    onChange={(e) => setStudentData((p) => ({ ...p, guardianPhone: e.target.value }))}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                                />
                            </div>
                        </div>
                    </div>
                );
            case 4:
                return (
                    <div className="mt-6">
                        <h3 className="text-base font-semibold text-gray-900 mb-3">Review Your Details</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700">
                            <p><span className="font-semibold">Name:</span> {studentData.firstName} {studentData.lastName}</p>
                            <p><span className="font-semibold">Email:</span> {studentData.email}</p>
                            <p><span className="font-semibold">Phone:</span> {studentData.phone}</p>
                            <p><span className="font-semibold">Status:</span> {studentData.currentStatus}</p>
                            <p><span className="font-semibold">Branch:</span> {studentData.branch || "-"}</p>
                            <p><span className="font-semibold">Year:</span> {studentData.studyYear || "-"}</p>
                            <p><span className="font-semibold">School/College:</span> {studentData.schoolCollege}</p>
                            <p><span className="font-semibold">City:</span> {studentData.city}</p>
                            <p><span className="font-semibold">Program:</span> {studentData.programInterest}</p>
                            <p className="sm:col-span-2"><span className="font-semibold">Sales Courses:</span> {studentData.salesSelections.length ? studentData.salesSelections.join(", ") : "-"}</p>
                            <p className="sm:col-span-2"><span className="font-semibold">CRA Courses:</span> {studentData.craSelections.length ? studentData.craSelections.join(", ") : "-"}</p>
                            <p><span className="font-semibold">Guardian:</span> {studentData.guardianName}</p>
                            <p><span className="font-semibold">Guardian Phone:</span> {studentData.guardianPhone}</p>
                        </div>
                        <div className="mt-6 space-y-3">
                            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-sm text-gray-700 max-h-40 overflow-y-auto">
                                <p className="font-semibold mb-1">Terms & Conditions</p>
                                <p>
                                    By registering, you confirm all details are correct and consent to receive communications.
                                </p>
                            </div>
                            <label className="flex items-center gap-2 text-sm text-gray-700">
                                <input
                                    type="checkbox"
                                    checked={studentData.agreeTerms}
                                    onChange={(e) => setStudentData((p) => ({ ...p, agreeTerms: e.target.checked }))}
                                    className="w-4 h-4 text-indigo-600 rounded border-gray-300"
                                />
                                <span>
                                    I have read and agree to the terms and conditions
                                    <span className="text-red-500 ml-0.5">*</span>
                                </span>
                            </label>
                            <button
                                onClick={onStudentSubmit}
                                className="w-full mt-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl text-sm flex items-center justify-center gap-2"
                            >
                                Register as Student
                                <FaCheckCircle />
                            </button>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    // Teacher Step Fields
    const renderTeacherFields = () => {
        switch (teacherStep) {
            case 1:
                return (
                    <div className="space-y-4 mt-6">
                        {["firstName", "lastName", "email"].map((field) => (
                            <div key={field} className="flex flex-col gap-1">
                                <label className="text-sm font-medium text-gray-700">
                                    {field === "firstName" ? "First Name" : field === "lastName" ? "Last Name" : "Email"}
                                    <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type={field === "email" ? "email" : "text"}
                                    value={teacherData[field]}
                                    onChange={(e) => setTeacherData((p) => ({ ...p, [field]: e.target.value }))}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
                                />
                            </div>
                        ))}
                        {renderPasswordInput(
                            teacherData.password,
                            (v) => setTeacherData((p) => ({ ...p, password: v })),
                            showPassword,
                            () => setShowPassword((p) => !p),
                            "Password"
                        )}
                        {renderPasswordInput(
                            teacherData.confirmPassword,
                            (v) => setTeacherData((p) => ({ ...p, confirmPassword: v })),
                            showConfirmPassword,
                            () => setShowConfirmPassword((p) => !p),
                            "Confirm Password"
                        )}
                        {teacherData.password && (
                            <p className="text-xs text-gray-500 mt-1">
                                Use 8+ chars with uppercase, lowercase, number and special character.
                            </p>
                        )}
                    </div>
                );
            case 2:
                return (
                    <div className="space-y-4 mt-6">
                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-medium text-gray-700">
                                Phone Number<span className="text-red-500">*</span>
                            </label>
                            <input
                                value={teacherData.phone}
                                onChange={(e) => setTeacherData((p) => ({ ...p, phone: e.target.value }))}
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-medium text-gray-700">
                                City<span className="text-red-500">*</span>
                            </label>
                            <input
                                value={teacherData.city}
                                onChange={(e) => setTeacherData((p) => ({ ...p, city: e.target.value }))}
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-medium text-gray-700">
                                Highest Education<span className="text-red-500">*</span>
                            </label>
                            <select
                                value={teacherData.highestEducation}
                                onChange={(e) => setTeacherData((p) => ({ ...p, highestEducation: e.target.value }))}
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm bg-white"
                            >
                                <option value="">Select education</option>
                                {educationOptions.map((e) => (
                                    <option key={e} value={e}>
                                        {e}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-medium text-gray-700">
                                Total Experience<span className="text-red-500">*</span>
                            </label>
                            <select
                                value={teacherData.experienceRange}
                                onChange={(e) => setTeacherData((p) => ({ ...p, experienceRange: e.target.value }))}
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm bg-white"
                            >
                                <option value="">Select experience</option>
                                {experienceOptions.map((e) => (
                                    <option key={e} value={e}>
                                        {e}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-medium text-gray-700">
                                Current / Last Institution<span className="text-red-500">*</span>
                            </label>
                            <input
                                value={teacherData.institution}
                                onChange={(e) => setTeacherData((p) => ({ ...p, institution: e.target.value }))}
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
                            />
                        </div>
                    </div>
                );
            case 3:
                return (
                    <div className="space-y-4 mt-6">
                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-medium text-gray-700">
                                Subject Expertise<span className="text-red-500">*</span>
                            </label>
                            <input
                                value={teacherData.subjectExpertise}
                                onChange={(e) => setTeacherData((p) => ({ ...p, subjectExpertise: e.target.value }))}
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-medium text-gray-700">LinkedIn Profile URL</label>
                            <input
                                value={teacherData.linkedin}
                                onChange={(e) => setTeacherData((p) => ({ ...p, linkedin: e.target.value }))}
                                placeholder="https://www.linkedin.com/in/username"
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-medium text-gray-700">Experience PDF URL</label>
                            <input
                                value={teacherData.experiencePdfUrl}
                                onChange={(e) => setTeacherData((p) => ({ ...p, experiencePdfUrl: e.target.value }))}
                                placeholder="https://example.com/experience.pdf"
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
                            />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1">
                                <label className="text-sm font-medium text-gray-700">
                                    Preferred Mode<span className="text-red-500">*</span>
                                </label>
                                <select
                                    value={teacherData.teachingMode}
                                    onChange={(e) => setTeacherData((p) => ({ ...p, teachingMode: e.target.value }))}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm bg-white"
                                >
                                    <option value="">Select mode</option>
                                    <option value="Online">Online</option>
                                    <option value="Offline">Offline</option>
                                    <option value="Hybrid">Hybrid</option>
                                </select>
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="text-sm font-medium text-gray-700">
                                    Expected Hourly Rate (INR)
                                </label>
                                <input
                                    value={teacherData.expectedHourlyRate}
                                    onChange={(e) => setTeacherData((p) => ({ ...p, expectedHourlyRate: e.target.value }))}
                                    placeholder="e.g. 800"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
                                />
                            </div>
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-medium text-gray-700">
                                Availability (Days & Time)<span className="text-red-500">*</span>
                            </label>
                            <input
                                value={teacherData.availability}
                                onChange={(e) => setTeacherData((p) => ({ ...p, availability: e.target.value }))}
                                placeholder="e.g. Mon-Fri, 6pm - 9pm"
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
                            />
                        </div>
                    </div>
                );
            case 4:
                return (
                    <div className="mt-6">
                        <div className="space-y-4">
                            <p className="text-sm font-semibold text-gray-800 mb-2">Languages Spoken</p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {languagesOptions.map((lang) => (
                                    <label
                                        key={lang}
                                        className="flex items-center gap-2 text-xs border border-gray-200 rounded-lg px-3 py-2 cursor-pointer hover:bg-gray-50"
                                    >
                                        <input
                                            type="checkbox"
                                            checked={teacherData.languages.includes(lang)}
                                            onChange={() => toggleArrayField("languages", lang, (v) => setTeacherData((p) => ({ ...p, languages: v })), teacherData.languages)}
                                            className="w-4 h-4 text-emerald-600 rounded border-gray-300"
                                        />
                                        <span className="text-gray-700">{lang}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                        <div className="flex flex-col gap-1 mt-4">
                            <label className="text-sm font-medium text-gray-700">Short Bio<span className="text-red-500">*</span></label>
                            <textarea
                                value={teacherData.bio}
                                onChange={(e) => setTeacherData((p) => ({ ...p, bio: e.target.value }))}
                                rows={3}
                                placeholder="Briefly describe your teaching style and experience"
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm resize-none"
                            />
                        </div>
                        <h3 className="text-base font-semibold text-gray-900 mt-6 mb-3">Review Your Details</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700">
                            <p><span className="font-semibold">Name:</span> {teacherData.firstName} {teacherData.lastName}</p>
                            <p><span className="font-semibold">Email:</span> {teacherData.email}</p>
                            <p><span className="font-semibold">Phone:</span> {teacherData.phone}</p>
                            <p><span className="font-semibold">City:</span> {teacherData.city}</p>
                            <p><span className="font-semibold">Education:</span> {teacherData.highestEducation}</p>
                            <p><span className="font-semibold">Experience:</span> {teacherData.experienceRange}</p>
                            <p><span className="font-semibold">Institution:</span> {teacherData.institution}</p>
                            <p><span className="font-semibold">Subject:</span> {teacherData.subjectExpertise}</p>
                            <p><span className="font-semibold">Mode:</span> {teacherData.teachingMode}</p>
                            <p><span className="font-semibold">Rate:</span> {teacherData.expectedHourlyRate || "-"}</p>
                            <p className="sm:col-span-2"><span className="font-semibold">Availability:</span> {teacherData.availability}</p>
                            <p className="sm:col-span-2"><span className="font-semibold">LinkedIn:</span> {teacherData.linkedin || "-"}</p>
                            <p className="sm:col-span-2"><span className="font-semibold">Experience PDF:</span> {teacherData.experiencePdfUrl || "-"}</p>
                            <p className="sm:col-span-2"><span className="font-semibold">Languages:</span> {teacherData.languages.length ? teacherData.languages.join(", ") : "-"}</p>
                            <p className="sm:col-span-2"><span className="font-semibold">Bio:</span> {teacherData.bio || "-"}</p>
                        </div>
                        <div className="mt-6 space-y-3">
                            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-sm text-gray-700 max-h-40 overflow-y-auto">
                                <p className="font-semibold mb-1">Terms & Conditions</p>
                                <p>
                                    By registering, you confirm the authenticity of your academic and professional information and agree to platform guidelines.
                                </p>
                            </div>
                            <label className="flex items-center gap-2 text-sm text-gray-700">
                                <input
                                    type="checkbox"
                                    checked={teacherData.agreeTerms}
                                    onChange={(e) => setTeacherData((p) => ({ ...p, agreeTerms: e.target.checked }))}
                                    className="w-4 h-4 text-emerald-600 rounded border-gray-300"
                                />
                                <span>
                                    I have read and agree to the terms and conditions
                                    <span className="text-red-500 ml-0.5">*</span>
                                </span>
                            </label>
                            <button
                                onClick={onTeacherSubmit}
                                className="w-full mt-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-xl text-sm flex items-center justify-center gap-2"
                            >
                                Register as Teacher
                                <FaCheckCircle />
                            </button>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    // Landing screen with role selection buttons
    if (currentView === "landing") {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 flex items-center justify-center px-4">
                <ToastContainer position="top-right" theme="colored" />
                <div className="max-w-5xl w-full grid md:grid-cols-2 gap-10">
                    <button
                        onClick={() => {
                            setRole("Student");
                            setCurrentView("student");
                        }}
                        className="group bg-slate-900/60 border border-slate-700/80 hover:border-indigo-500/80 rounded-3xl p-6 md:p-8 text-left flex flex-col justify-between shadow-xl hover:shadow-indigo-500/40 transition"
                    >
                        <div className="flex items-center gap-5 mb-4">
                            <div className="w-16 h-16 rounded-3xl bg-indigo-500/30 flex items-center justify-center text-indigo-400 text-3xl">
                                <FaUserGraduate />
                            </div>
                            <div>
                                <h2 className="text-2xl font-semibold text-white">Register as Student</h2>
                                <p className="text-sm text-indigo-300 mt-1">
                                    Create your learning profile, explore courses and programs.
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center justify-between mt-4 text-indigo-400 text-sm font-medium">
                            <span>3 steps • ~2 minutes</span>
                            <FaArrowRight className="transition-transform group-hover:translate-x-2" />
                        </div>
                    </button>

                    <button
                        onClick={() => {
                            setRole("Teacher");
                            setCurrentView("teacher");
                        }}
                        className="group bg-slate-900/60 border border-slate-700/80 hover:border-emerald-500/80 rounded-3xl p-6 md:p-8 text-left flex flex-col justify-between shadow-xl hover:shadow-emerald-500/40 transition"
                    >
                        <div className="flex items-center gap-5 mb-4">
                            <div className="w-16 h-16 rounded-3xl bg-emerald-500/30 flex items-center justify-center text-emerald-400 text-3xl">
                                <FaChalkboardTeacher />
                            </div>
                            <div>
                                <h2 className="text-2xl font-semibold text-white">Register as Teacher</h2>
                                <p className="text-sm text-emerald-300 mt-1">
                                    Showcase your expertise and start teaching motivated learners.
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center justify-between mt-4 text-emerald-400 text-sm font-medium">
                            <span>3 steps • Profile-ready</span>
                            <FaArrowRight className="transition-transform group-hover:translate-x-2" />
                        </div>
                    </button>
                </div>
            </div>
        );
    }

    // Student form screen
    if (currentView === "student") {
        return (
            <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">
                <ToastContainer position="top-right" theme="colored" />
                <div className="w-full max-w-xl bg-white rounded-3xl shadow-xl p-6 md:p-8">
                    <div className="flex items-center justify-between mb-4">
                        <button
                            onClick={() => {
                                setCurrentView("landing");
                                setStudentStep(1);
                                setStudentData({
                                    firstName: "",
                                    lastName: "",
                                    email: "",
                                    password: "",
                                    confirmPassword: "",
                                    phone: "",
                                    currentStatus: "",
                                    branch: "",
                                    studyYear: "",
                                    schoolCollege: "",
                                    city: "",
                                    programInterest: "",
                                    salesSelections: [],
                                    craSelections: [],
                                    guardianName: "",
                                    guardianPhone: "",
                                    agreeTerms: false,
                                });
                            }}
                            className="inline-flex items-center gap-2 text-xs text-gray-500 hover:text-gray-700"
                        >
                            <FaArrowLeft size={12} />
                            Back
                        </button>
                        <span className="text-xs text-gray-500">
                            Step {studentStep} of {studentSteps.length}
                        </span>
                    </div>
                    <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                        Student Registration
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-indigo-50 text-indigo-500 text-xs"><FaUserGraduate /></span>
                    </h2>
                    <p className="text-xs text-gray-500 mt-1">
                        Fill the fields in each step. Progress and review page help you verify before final register.
                    </p>
                    {renderProgressBar(studentStep, studentSteps.length)}
                    {renderStudentFields()}
                    <div className="mt-6 flex items-center justify-between">
                        <button
                            disabled={studentStep === 1}
                            onClick={() => setStudentStep((s) => Math.max(1, s - 1))}
                            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium border ${studentStep === 1
                                    ? "border-gray-200 text-gray-300 cursor-not-allowed"
                                    : "border-gray-300 text-gray-700 hover:bg-gray-50"
                                }`}
                        >
                            <FaArrowLeft size={12} />
                            Previous
                        </button>
                        {studentStep < studentSteps.length ? (
                            <button
                                onClick={onStudentNext}
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-xs font-semibold text-white shadow-sm"
                            >
                                Next
                                <FaArrowRight size={12} />
                            </button>
                        ) : null}
                    </div>
                </div>
            </div>
        );
    }

    // Teacher form screen
    if (currentView === "teacher") {
        return (
            <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">
                <ToastContainer position="top-right" theme="colored" />
                <div className="w-full max-w-xl bg-white rounded-3xl shadow-xl p-6 md:p-8">
                    <div className="flex items-center justify-between mb-4">
                        <button
                            onClick={() => {
                                setCurrentView("landing");
                                setTeacherStep(1);
                                setTeacherData({
                                    firstName: "",
                                    lastName: "",
                                    email: "",
                                    password: "",
                                    confirmPassword: "",
                                    phone: "",
                                    city: "",
                                    highestEducation: "",
                                    experienceRange: "",
                                    institution: "",
                                    subjectExpertise: "",
                                    linkedin: "",
                                    experiencePdfUrl: "",
                                    teachingMode: "",
                                    availability: "",
                                    expectedHourlyRate: "",
                                    languages: [],
                                    bio: "",
                                    agreeTerms: false,
                                });
                            }}
                            className="inline-flex items-center gap-2 text-xs text-gray-500 hover:text-gray-700"
                        >
                            <FaArrowLeft size={12} />
                            Back
                        </button>
                        <span className="text-xs text-gray-500">
                            Step {teacherStep} of {teacherSteps.length}
                        </span>
                    </div>
                    <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                        Teacher Registration
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-emerald-50 text-emerald-500 text-xs"><FaChalkboardTeacher /></span>
                    </h2>
                    <p className="text-xs text-gray-500 mt-1">
                        Complete each step and review your teaching profile before final register.
                    </p>
                    {renderProgressBar(teacherStep, teacherSteps.length)}
                    {renderTeacherFields()}
                    <div className="mt-6 flex items-center justify-between">
                        <button
                            disabled={teacherStep === 1}
                            onClick={() => setTeacherStep((s) => Math.max(1, s - 1))}
                            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium border ${teacherStep === 1
                                    ? "border-gray-200 text-gray-300 cursor-not-allowed"
                                    : "border-gray-300 text-gray-700 hover:bg-gray-50"
                                }`}
                        >
                            <FaArrowLeft size={12} />
                            Previous
                        </button>
                        {teacherStep < teacherSteps.length ? (
                            <button
                                onClick={onTeacherNext}
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-xs font-semibold text-white shadow-sm"
                            >
                                Next
                                <FaArrowRight size={12} />
                            </button>
                        ) : null}
                    </div>
                </div>
            </div>
        );
    }

    return null;
};

export default MultiRoleRegistration;