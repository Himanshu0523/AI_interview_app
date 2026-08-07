// src/app/router.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from '@/layouts/MainLayout';
import AuthLayout from '@/layouts/AuthLayout';
import DashboardLayout from '@/layouts/DashboardLayout';
import InterviewLayout from '@/layouts/InterviewLayout';
import HomePage from '@/pages/HomePage';
import LoginPage from '@/pages/LoginPage';
import RegisterPage from '@/pages/RegisterPage';
import DashboardPage from '@/pages/DashboardPage';
import InterviewPage from '@/pages/InterviewPage';
import ResumePage from '@/pages/ResumePage';
import ReportPage from '@/pages/ReportPage';
import ProfilePage from '@/pages/ProfilePage';
import SettingsPage from '@/pages/SettingsPage';
import NotFoundPage from '@/pages/NotFoundPage';
import ProtectedRoute from '@/features/auth/components/ProtectedRoute';
import AboutPage from '@/pages/AboutPage';
import PricingPage from '@/pages/PricingPage';
import BlogPage from '@/pages/BlogPage';
// import BlogPostPage from '@/pages/BlogPostPage';
import ContactPage from '@/pages/ContactPage';
import FAQPage from '@/pages/FAQPage';
// import TermsPage from '@/pages/TermsPage';
import PrivacyPage from '@/pages/PrivacyPage';
import LiveFeedbackPage from '@/pages/LiveFeedbackPage';
import SchedulePage from '@/pages/SchedulePage';
import SkillGapPage from '@/pages/SkillGapPage';
import ResumeBuilderPage from '@/pages/ResumeBuilderPage';
// import CommunityPage from '@/pages/CommunityPage';

export const Router = () => {
  return (
    <Routes>
      {/* Public Routes with MainLayout */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/blog" element={<BlogPage />} />
        {/* <Route path="/blog/:id" element={<BlogPostPage />} /> */}
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/faq" element={<FAQPage />} />
        {/* <Route path="/terms" element={<TermsPage />} /> */}
        <Route path="/privacy" element={<PrivacyPage />} />
      </Route>

      {/* Auth Routes with AuthLayout */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      {/* Protected Dashboard Routes */}
      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/resume" element={<ResumePage />} />
        <Route path="/resume-builder" element={<ResumeBuilderPage />} />
        <Route path="/report/:id" element={<ReportPage />} />
        <Route path="/skill-gap" element={<SkillGapPage />} />
        <Route path="/schedule" element={<SchedulePage />} />
        {/* <Route path="/community" element={<CommunityPage />} /> */}
      </Route>

      {/* Protected Interview Routes */}
      <Route
        element={
          <ProtectedRoute>
            <InterviewLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/interview" element={<InterviewPage />} />
        <Route path="/interview/:id" element={<InterviewPage />} />
        <Route path="/live-feedback" element={<LiveFeedbackPage />} />
      </Route>

      {/* 404 Page */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};