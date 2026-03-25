/**
 * 구글 Apps Script Web App에 데이터를 POST 전송합니다.
 */

export const submitEmailToSheet = async (email: string) => {
  // 사용자가 배포한 Google Apps Script Web App URL을 환경 변수로 관리하거나 직접 하드코딩합니다.
  const SCRIPT_URL = import.meta.env.VITE_GOOGLE_SHEET_URL || "YOUR_GOOGLE_SCRIPT_WEB_APP_URL";
  
  if (SCRIPT_URL === "YOUR_GOOGLE_SCRIPT_WEB_APP_URL") {
    console.warn("Google Apps Script URL이 설정되지 않았습니다. 현재는 콘솔에만 기록됩니다.");
    console.log(`[Google Sheet Mock] 등록된 이메일: ${email}`);
    // 시뮬레이션을 위한 딜레이
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { success: true, message: "가짜 전송 성공" };
  }

  try {
    // URLSearchParams를 이용하여 x-www-form-urlencoded 형식으로 전송
    const formData = new URLSearchParams();
    formData.append("email", email);

    // 구글 Apps Script에는 no-cors 모드로 전송하는 것이 일반적 (리다이렉션으로 인해 막히는 현상 방지)
    await fetch(SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: formData,
    });

    // no-cors이기 때문에 항상 성공으로 처리됨
    return { success: true };
  } catch (error) {
    console.error("이메일 전송 중 오류 발생:", error);
    return { success: false, error };
  }
};
