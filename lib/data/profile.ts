import localProfile from "@/github-profile/profile.json";

export interface ProfileData {
  profile: {
    name: string;
    fullName: string;
    role: string;
    headline: string;
    workAuthorization: string;
  };
  contact: {
    email: string;
    location: string;
    airportCode: string;
    github: string;
    calendly?: string;
  };
  qualifications: {
    metrics: { value: string; label: string }[];
    certificates: { title: string; subtitle: string }[];
    aircraft: { title: string; subtitle: string }[];
    training: { year: string; school: string; detail: string }[];
  };
  testimonials?: { quote: string; author: string; context: string }[];
}

const GITHUB_PROFILE_URL =
  "https://raw.githubusercontent.com/angelndeze/angelndeze/main/profile.json";

export async function getProfileData(): Promise<ProfileData> {
  try {
    const res = await fetch(GITHUB_PROFILE_URL, {
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return localProfile as ProfileData;
    }

    const data = (await res.json()) as ProfileData;
    if (!data?.qualifications || !data?.contact) {
      return localProfile as ProfileData;
    }

    return data;
  } catch {
    return localProfile as ProfileData;
  }
}
