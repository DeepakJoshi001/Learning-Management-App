import AsyncStorage from "@react-native-async-storage/async-storage";
import { Alert } from "react-native";
import { create } from "zustand";
import { apiClient } from "../api/axios";

export interface Course {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  instructor?: Instructor;
}

export interface Instructor {
  name: {
    first: string;
    last: string;
  };
  picture: {
    large: string;
    medium: string;
  };
}

interface CourseState {
  courses: Course[];
  instructors: Instructor[];
  bookmarkedCourseIds: number[];
  enrolledCourseIds: number[];
  completedCourseIds: number[];
  isLoading: boolean;
  error: string | null;
  fetchCourses: () => Promise<void>;
  toggleBookmark: (courseId: number) => Promise<void>;
  enrollCourse: (courseId: number) => Promise<void>;
  completeCourse: (courseId: number) => Promise<void>;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  restoreBookmarks: () => Promise<void>;
}

export const useCourseStore = create<CourseState>((set, get) => ({
  courses: [],
  instructors: [],
  bookmarkedCourseIds: [],
  enrolledCourseIds: [],
  completedCourseIds: [],
  isLoading: false,
  error: null,
  searchQuery: "",

  setSearchQuery: (query: string) => set({ searchQuery: query }),

  restoreBookmarks: async () => {
    try {
      const stored = await AsyncStorage.getItem("bookmarked_courses");
      if (stored) set({ bookmarkedCourseIds: JSON.parse(stored) });
      const storedEnrolls = await AsyncStorage.getItem("enrolled_courses");
      if (storedEnrolls) set({ enrolledCourseIds: JSON.parse(storedEnrolls) });
      const storedCompletes = await AsyncStorage.getItem("completed_courses");
      if (storedCompletes)
        set({ completedCourseIds: JSON.parse(storedCompletes) });
    } catch (e) {
      console.error("Failed to restore bookmarks", e);
    }
  },

  enrollCourse: async (courseId: number) => {
    const { enrolledCourseIds } = get();
    if (!enrolledCourseIds.includes(courseId)) {
      const newEnrolled = [...enrolledCourseIds, courseId];
      set({ enrolledCourseIds: newEnrolled });
      AsyncStorage.setItem(
        "enrolled_courses",
        JSON.stringify(newEnrolled),
      ).catch(() => {});
    }
  },

  completeCourse: async (courseId: number) => {
    const { completedCourseIds } = get();
    if (!completedCourseIds.includes(courseId)) {
      const newCompleted = [...completedCourseIds, courseId];
      set({ completedCourseIds: newCompleted });
      AsyncStorage.setItem(
        "completed_courses",
        JSON.stringify(newCompleted),
      ).catch(() => {});
    }
  },

  fetchCourses: async () => {
    set({ isLoading: true, error: null });
    try {
      console.log("Fetching courses and instructors...");
      // Parallel data fetching for performance
      const [coursesRes, instructorsRes] = await Promise.all([
        apiClient.get("/api/v1/public/randomproducts"),
        apiClient.get("/api/v1/public/randomusers"),
      ]);

      console.log("Courses API status:", coursesRes.status);
      console.log("Instructors API status:", instructorsRes.status);

      // Robust parsing: search for the array in common freeapi paths
      const rawCourses =
        coursesRes.data?.data?.data || coursesRes.data?.data || [];
      const rawInstructors =
        instructorsRes.data?.data?.data || instructorsRes.data?.data || [];

      console.log(
        "Raw courses count:",
        Array.isArray(rawCourses) ? rawCourses.length : "Not an array",
      );
      console.log(
        "Raw instructors count:",
        Array.isArray(rawInstructors) ? rawInstructors.length : "Not an array",
      );

      // Ensure we have arrays
      const coursesList = Array.isArray(rawCourses) ? rawCourses : [];
      const instructorsList = Array.isArray(rawInstructors)
        ? rawInstructors
        : [];

      // Map mock products to our Course interface and assign a random instructor
      const courses: Course[] = coursesList.map((c: any, index: number) => ({
        id: c.id || Math.random(),
        title: c.title || "Untitled Curriculum",
        description:
          c.description || "No description available for this module.",
        price: c.price || 0,
        thumbnail:
          c.thumbnail ||
          c.images?.[0] ||
          "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800",
        instructor:
          instructorsList.length > 0
            ? instructorsList[index % instructorsList.length]
            : undefined,
      }));

      set({ courses, instructors: instructorsList, isLoading: false });
      console.log("Ready: Courses mapped successfully");
    } catch (error: any) {
      console.error("Fetch Courses Error:", error);
      set({
        error:
          error?.response?.data?.message ||
          error?.message ||
          "Connection failed",
        isLoading: false,
      });
    }
  },

  toggleBookmark: async (courseId: number) => {
    const { bookmarkedCourseIds } = get();
    let newBookmarks = [...bookmarkedCourseIds];

    if (newBookmarks.includes(courseId)) {
      newBookmarks = newBookmarks.filter((id) => id !== courseId);
    } else {
      newBookmarks.push(courseId);
    }

    set({ bookmarkedCourseIds: newBookmarks });

    // Check if user hit the 5 bookmarks notification threshold
    if (newBookmarks.length === 5 && !bookmarkedCourseIds.includes(courseId)) {
      requestAnimationFrame(() => {
        Alert.alert(
          "Achievement Unlocked! 🎉",
          "You have bookmarked 5 courses! Keep exploring to learn more.",
        );
      });

      // sendNotification();
    }

    try {
      await AsyncStorage.setItem(
        "bookmarked_courses",
        JSON.stringify(newBookmarks),
      );
    } catch (e) {
      console.error("Failed to save bookmark", e);
    }
  },
}));
