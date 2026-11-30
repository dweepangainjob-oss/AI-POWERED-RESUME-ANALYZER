import os
import time
import shutil
import sys
from playwright.sync_api import sync_playwright

OUTPUT_DIR_LOCAL = r"D:\AI-POWERED-RESUME-ANALYZER-main\public\screenshots"
OUTPUT_DIR_ARTIFACT = r"C:\Users\user\.gemini\antigravity-ide\brain\31caa100-e619-4361-b900-6ddb075c3b3d\screenshots"

os.makedirs(OUTPUT_DIR_LOCAL, exist_ok=True)
os.makedirs(OUTPUT_DIR_ARTIFACT, exist_ok=True)

AUTH_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI5IiwiZXhwIjoxNzg5ODM3NDUxfQ.1KLAbuP-DTWaCPegSuieTVd3eJLP9rtdSyGXMl1N3pY"
AUTH_USER = '{"id":9,"username":"admin","email":"admin@resumemind.ai","role":"admin"}'

def save_both(page, filename, full_page=False):
    local_path = os.path.join(OUTPUT_DIR_LOCAL, filename)
    artifact_path = os.path.join(OUTPUT_DIR_ARTIFACT, filename)
    page.screenshot(path=local_path, full_page=full_page)
    shutil.copyfile(local_path, artifact_path)
    print(f"[SAVED] {filename}", flush=True)

def run():
    print("Starting Playwright browser...", flush=True)
    with sync_playwright() as p:
        browser = p.chromium.launch(
            executable_path=r"C:\Program Files\Google\Chrome\Application\chrome.exe",
            headless=True
        )
        
        # 1. Desktop context for public routes
        context = browser.new_context(viewport={"width": 1440, "height": 900})
        page = context.new_page()

        # 2. Login Page
        print("Capturing 02: Login Page...", flush=True)
        page.goto("http://localhost:8080/login", wait_until="networkidle")
        time.sleep(1)
        save_both(page, "02_login_page.png")

        # 3. Registration Page
        print("Capturing 03: Registration Page...", flush=True)
        page.goto("http://localhost:8080/register", wait_until="networkidle")
        time.sleep(1)
        save_both(page, "03_registration_page.png")

        # Authenticate session in localStorage
        page.evaluate(f'''() => {{
            localStorage.setItem("authToken", "{AUTH_TOKEN}");
            localStorage.setItem("authUser", '{AUTH_USER}');
        }}''')

        # 1. Landing Page / Dashboard of ResumeMind AI
        print("Capturing 01: Landing Page / Dashboard...", flush=True)
        page.goto("http://localhost:8080/", wait_until="networkidle")
        time.sleep(1.5)
        save_both(page, "01_landing_page_dashboard.png")

        # 4. Dashboard with module cards
        print("Capturing 04: Dashboard with Module Cards...", flush=True)
        page.set_viewport_size({"width": 1440, "height": 1100})
        page.evaluate("window.scrollTo(0, 520)")
        time.sleep(1)
        save_both(page, "04_dashboard_module_cards.png")
        page.evaluate("window.scrollTo(0, 0)")
        page.set_viewport_size({"width": 1440, "height": 900})

        # 5. Resume-Job Fit Engine — input panel
        print("Capturing 05: Resume-Job Fit Engine — Input Panel...", flush=True)
        page.goto("http://localhost:8080/resume-fit", wait_until="networkidle")
        time.sleep(1.5)
        save_both(page, "05_resume_fit_input_panel.png")

        # 6. Resume-Job Fit Engine — analysis results with tabs
        print("Capturing 06: Resume-Job Fit Engine — Analysis Results...", flush=True)
        page.evaluate("""() => {
            const btns = Array.from(document.querySelectorAll('button'));
            const b = btns.find(x => x.textContent.includes('View Sample Analysis'));
            if (b) b.click();
        }""")
        time.sleep(1.5)
        save_both(page, "06_resume_fit_analysis_results.png")

        # 7. Resume library listing
        print("Capturing 07: Resume Library Listing...", flush=True)
        page.goto("http://localhost:8080/resume-library", wait_until="networkidle")
        time.sleep(1.5)
        save_both(page, "07_resume_library_listing.png")

        # 8. Resume ranking results
        print("Capturing 08: Resume Ranking Results...", flush=True)
        page.goto("http://localhost:8080/resume-ranking", wait_until="networkidle")
        time.sleep(1.5)
        save_both(page, "08_resume_ranking_results.png")

        # 9. Resume chat interface
        print("Capturing 09: Resume Chat Interface...", flush=True)
        page.goto("http://localhost:8080/resume-chat", wait_until="networkidle")
        time.sleep(1.5)
        save_both(page, "09_resume_chat_interface.png")

        # 10. Batch upload with progress
        print("Capturing 10: Batch Upload with Progress...", flush=True)
        page.goto("http://localhost:8080/batch-upload", wait_until="networkidle")
        time.sleep(1.5)
        save_both(page, "10_batch_upload_progress.png")

        # 11. Resume export options
        print("Capturing 11: Resume Export Options...", flush=True)
        page.goto("http://localhost:8080/resume-export", wait_until="networkidle")
        time.sleep(1.5)
        save_both(page, "11_resume_export_options.png")

        # 12. Skill dictionary management
        print("Capturing 12: Skill Dictionary Management...", flush=True)
        page.goto("http://localhost:8080/skill-dictionary", wait_until="networkidle")
        time.sleep(1.5)
        save_both(page, "12_skill_dictionary_management.png")

        # 13. Turnover and retention dashboard
        print("Capturing 13: Turnover and Retention Dashboard...", flush=True)
        page.goto("http://localhost:8080/turnover-retention", wait_until="networkidle")
        time.sleep(1.5)
        save_both(page, "13_turnover_retention_dashboard.png")

        # 14. Interview co-pilot
        print("Capturing 14: Interview Co-pilot...", flush=True)
        page.goto("http://localhost:8080/interview-copilot", wait_until="networkidle")
        time.sleep(1.5)
        save_both(page, "14_interview_copilot.png")

        # 15. Onboarding journey generator
        print("Capturing 15: Onboarding Journey Generator...", flush=True)
        page.goto("http://localhost:8080/onboarding", wait_until="networkidle")
        time.sleep(1.5)
        save_both(page, "15_onboarding_journey_generator.png")

        # 16. Performance feedback writer
        print("Capturing 16: Performance Feedback Writer...", flush=True)
        page.goto("http://localhost:8080/performance", wait_until="networkidle")
        time.sleep(1.5)
        save_both(page, "16_performance_feedback_writer.png")

        # 17. Compensation fairness analyzer
        print("Capturing 17: Compensation Fairness Analyzer...", flush=True)
        page.goto("http://localhost:8080/compensation", wait_until="networkidle")
        time.sleep(1.5)
        save_both(page, "17_compensation_fairness_analyzer.png")

        # 18. Learning path recommender
        print("Capturing 18: Learning Path Recommender...", flush=True)
        page.goto("http://localhost:8080/learning-paths", wait_until="networkidle")
        time.sleep(1.5)
        save_both(page, "18_learning_path_recommender.png")

        # 19. Attendance anomaly detector
        print("Capturing 19: Attendance Anomaly Detector...", flush=True)
        page.goto("http://localhost:8080/attendance", wait_until="networkidle")
        time.sleep(1.5)
        save_both(page, "19_attendance_anomaly_detector.png")

        # 20. Diversity and inclusion analytics
        print("Capturing 20: Diversity and Inclusion Analytics...", flush=True)
        page.goto("http://localhost:8080/diversity-inclusion", wait_until="networkidle")
        time.sleep(1.5)
        save_both(page, "20_diversity_inclusion_analytics.png")

        # 21. Admin role predictor console
        print("Capturing 21: Admin Role Predictor Console...", flush=True)
        page.goto("http://localhost:8080/admin/role-predictor", wait_until="networkidle")
        time.sleep(1.5)
        save_both(page, "21_admin_role_predictor_console.png")

        # 22. Mobile responsive views
        print("Capturing 22: Mobile Responsive Views...", flush=True)
        mobile_context = browser.new_context(
            viewport={"width": 390, "height": 844},
            is_mobile=True,
            user_agent="Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1"
        )
        mobile_page = mobile_context.new_page()
        mobile_page.goto("http://localhost:8080/login", wait_until="networkidle")
        mobile_page.evaluate(f'''() => {{
            localStorage.setItem("authToken", "{AUTH_TOKEN}");
            localStorage.setItem("authUser", '{AUTH_USER}');
        }}''')
        mobile_page.goto("http://localhost:8080/", wait_until="networkidle")
        time.sleep(1.5)
        # Click mobile menu trigger
        mobile_page.evaluate("""() => {
            const trigger = document.getElementById('mobile-menu-trigger');
            if (trigger) trigger.click();
        }""")
        time.sleep(1)
        save_both(mobile_page, "22_mobile_responsive_view.png")

        browser.close()
        print("\nAll 22 screenshots captured successfully!", flush=True)

if __name__ == "__main__":
    run()
