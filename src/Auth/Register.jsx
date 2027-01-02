import { useState, useEffect } from 'react';
import axios from 'axios';
import { mainAPI } from '../api';
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaPhone,
  FaGraduationCap,
  FaBookOpen,
  FaCamera,
  FaEye,
  FaEyeSlash,
  FaArrowRight,
  FaChalkboardTeacher,
  FaUserGraduate,
  FaUserShield,
  FaTimes,
} from 'react-icons/fa';

const educationCategories = [
  'Junior School',
  'Senior (SSCE)',
  'UTME',
  'A-Level',
  'University',
];

const examOptions = [
  'Junior School Examination',
  'WAEC',
  'NECO',
  'NABTEB',
  'JAMB UTME',
  'Cambridge A-Level',
  'University Examination',
  'Other',
];

// Preserving the exact values requested ("admin", "teacher", "sudent")
const userCategories = [
  { value: 'student', label: 'Student', icon: FaUserGraduate },
  { value: 'teacher', label: 'Teacher', icon: FaChalkboardTeacher },
  { value: 'admin', label: 'Admin', icon: FaUserShield },
];

const initialForm = {
  fullname: '',
  email: '',
  password: '',
  phone: '',
  accountType: 'Exam Candidate',
  userCategory: 'student',
  category: '',
  examRegistered: '',
  passport: null,
};

export default function Signup({ onSwitch, onSuccess }) {
  const [form, setForm] = useState(initialForm);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [preview, setPreview] = useState('');

  useEffect(() => {
    if (!form.passport) {
      setPreview('');
      return;
    }

    const objectUrl = URL.createObjectURL(form.passport);
    setPreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [form.passport]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === 'accountType' && value === 'Teacher'
        ? { category: '', examRegistered: '' }
        : {}),
    }));
  };

  const handlePassport = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image.');
      e.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Passport image must not exceed 5MB.');
      e.target.value = '';
      return;
    }

    setError('');
    setForm((prev) => ({
      ...prev,
      passport: file,
    }));
  };

  const removePassport = () => {
    setForm((prev) => ({
      ...prev,
      passport: null,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');

    if (form.password.length < 6) {
      setError('Password must contain at least 6 characters.');
      return;
    }

    if (
      form.accountType === 'Exam Candidate' &&
      (!form.category || !form.examRegistered)
    ) {
      setError('Please select your education category and examination.');
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append('fullname', form.fullname.trim());
      formData.append('email', form.email.trim().toLowerCase());
      formData.append('password', form.password);
      formData.append('phone', form.phone.trim());
      formData.append('accountType', form.accountType);
      formData.append('userCategory', form.userCategory);
      if (form.accountType === 'Exam Candidate') {
        formData.append('category', form.category);
        formData.append('examRegistered', form.examRegistered);
      }

      if (form.passport) {
        formData.append('passport', form.passport);
      }

      const response = await axios.post(
        `${mainAPI}/api/register`,
        formData
      );

      if (!response.data.success) {
        throw new Error(
          response.data.message || 'Registration failed.'
        );
      }

      // Registration succeeds; user can now log in.
      setForm(initialForm);

      if (onSuccess) {
        onSuccess(
          response.data.message ||
          'Account created successfully. Please sign in.'
        );
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        'Unable to create your account. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      className="auth-form signup-form"
      onSubmit={handleSubmit}
    >
      {error && (
        <div className="auth-error">{error}</div>
      )}

      {/* Account type */}
      <div className="auth-field">
        <label>Choose Account Type</label>

        <div className="account-type-options">
          <button
            type="button"
            className={`account-type-card ${
              form.accountType === 'Exam Candidate' ? 'active' : ''
            }`}
            onClick={() =>
              handleChange({
                target: {
                  name: 'accountType',
                  value: 'Exam Candidate',
                },
              })
            }
          >
            <FaUserGraduate />
            <span>Exam Candidate</span>
          </button>

          <button
            type="button"
            className={`account-type-card ${
              form.accountType === 'Teacher' ? 'active' : ''
            }`}
            onClick={() =>
              handleChange({
                target: {
                  name: 'accountType',
                  value: 'Teacher',
                },
              })
            }
          >
            <FaChalkboardTeacher />
            <span>Teacher</span>
          </button>
        </div>
      </div>

      {/* User category */}
      <div className="auth-field">
        <label>User Category</label>

        <div className="account-type-options">
          {userCategories.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              type="button"
              className={`account-type-card ${
                form.userCategory === value ? 'active' : ''
              }`}
              onClick={() =>
                handleChange({
                  target: {
                    name: 'userCategory',
                    value,
                  },
                })
              }
            >
              <Icon />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Full name */}
      <div className="auth-field">
        <label>Full Name</label>

        <div className="auth-input-wrap">
          <FaUser />
          <input
            type="text"
            name="fullname"
            placeholder="Enter your full name"
            value={form.fullname}
            onChange={handleChange}
            autoComplete="name"
            required
          />
        </div>
      </div>

      {/* Email */}
      <div className="auth-field">
        <label>Email Address</label>

        <div className="auth-input-wrap">
          <FaEnvelope />
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />
        </div>
      </div>

      {/* Phone */}
      <div className="auth-field">
        <label>
          Phone Number <span className="optional">(Optional)</span>
        </label>

        <div className="auth-input-wrap">
          <FaPhone />
          <input
            type="tel"
            name="phone"
            placeholder="Enter phone number"
            value={form.phone}
            onChange={handleChange}
            autoComplete="tel"
          />
        </div>
      </div>

      {/* Candidate education details */}
      {form.accountType === 'Exam Candidate' && (
        <>
          <div className="auth-field">
            <label>Education Category</label>

            <div className="auth-input-wrap">
              <FaGraduationCap />

              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                required
              >
                <option value="">Select education category</option>

                {educationCategories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="auth-field">
            <label>Examination Registered For</label>

            <div className="auth-input-wrap">
              <FaBookOpen />

              <select
                name="examRegistered"
                value={form.examRegistered}
                onChange={handleChange}
                required
              >
                <option value="">Select examination</option>

                {examOptions.map((exam) => (
                  <option key={exam} value={exam}>
                    {exam}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </>
      )}

      {/* Password */}
      <div className="auth-field">
        <label>Password</label>

        <div className="auth-input-wrap">
          <FaLock />

          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            placeholder="Create a password (min. 6 characters)"
            value={form.password}
            onChange={handleChange}
            autoComplete="new-password"
            minLength={6}
            required
          />

          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
      </div>

      {/* Optional passport */}
      <div className="auth-field">
        <label>
          Passport Photograph <span className="optional">(Optional)</span>
        </label>

        <div className="passport-upload">
          {preview ? (
            <div className="passport-preview">
              <img src={preview} alt="Passport preview" />

              <button
                type="button"
                onClick={removePassport}
                aria-label="Remove passport"
              >
                <FaTimes />
              </button>
            </div>
          ) : (
            <label className="passport-placeholder">
              <FaCamera />
              <span>Upload passport photograph</span>
              <small>JPG, PNG or WebP · Max 5MB</small>

              <input
                type="file"
                accept="image/*"
                onChange={handlePassport}
                hidden
              />
            </label>
          )}
        </div>
      </div>

      <button
        type="submit"
        className="auth-submit"
        disabled={loading}
      >
        {loading ? 'Creating Account...' : 'Create Account'}
        {!loading && <FaArrowRight />}
      </button>

      <div className="auth-switch">
        Already have an account?
        <button type="button" onClick={onSwitch}>
          Sign In
        </button>
      </div>
    </form>
  );
}
