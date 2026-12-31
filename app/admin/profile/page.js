"use client";

import { ProfileSettings } from "../components/settings/profileSetting";

export default function SecurityPage() {
  return (
    <div className="min-h-screen bg-[#F7F7F7] p-5 md:p-8">
      <div className="mx-auto max-w-3xl">
        <ProfileSettings />
      </div>
    </div>
  );
}