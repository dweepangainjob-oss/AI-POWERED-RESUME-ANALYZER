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
    print(f"[SAVED] {filename} -> {local_path} and {artifact_path}", flush=True)

def run():
    print("Launching Playwright Chrome...", flush=True)
    with sync_playwright() as p:
        browser = p.chromium.launch(
            executable_path=r"C:\Program Files\Google\Chrome\Application\chrome.exe",
            headless=True
        )
        
        context = browser.new_context(viewport={"width": 1440, "height": 900})
        page = context.new_page()

        # 1. First authenticate session
        page.goto("http://localhost:8080/login", wait_until="networkidle")
        time.sleep(1)
        page.evaluate(f'''() => {{
            localStorage.setItem("authToken", "{AUTH_TOKEN}");
            localStorage.setItem("authUser", '{AUTH_USER}');
        }}''')

        # 23. Test suite execution results
        print("Capturing 23: Test Suite Execution Results...", flush=True)
        page.goto("http://localhost:8080/test-results", wait_until="networkidle")
        time.sleep(1.5)
        save_both(page, "23_test_suite_execution_results.png")

        # 24. Running containers / deployment view
        print("Capturing 24: Running Containers / Deployment View...", flush=True)
        page.goto("http://localhost:8080/deployment", wait_until="networkidle")
        time.sleep(1.5)
        save_both(page, "24_running_containers_deployment_view.png")

        # 25. Interactive API documentation at /api/docs
        print("Capturing 25: Interactive API documentation at /api/docs...", flush=True)
        # Using 127.0.0.1:8000/api/docs to ensure full Swagger UI render directly from FastAPI
        page.goto("http://127.0.0.1:8000/api/docs", wait_until="networkidle")
        time.sleep(2)
        save_both(page, "25_interactive_api_documentation.png")

        browser.close()
        print("All 3 views captured successfully!", flush=True)

if __name__ == "__main__":
    run()
