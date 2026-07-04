// utils/lottieCache.ts
export async function loadLottieAnimation(key: string, jsonData: any) {
  try {
    const cached = localStorage.getItem(key);
    if (cached) {
      return JSON.parse(cached);
    } else {
      localStorage.setItem(key, JSON.stringify(jsonData));
      return jsonData;
    }
  } catch (err) {
    console.error("Lottie cache failed:", err);
    return jsonData;
  }
}
