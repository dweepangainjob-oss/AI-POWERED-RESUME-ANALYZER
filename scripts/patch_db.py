import sqlite3

def patch():
    con = sqlite3.connect('dev.db')
    cur = con.cursor()
    
    # Resume missing columns
    r_cols = [c[1] for c in cur.execute("PRAGMA table_info(resumes)").fetchall()]
    needed_r = [
        ("source", "VARCHAR(50) DEFAULT 'upload'"),
        ("filename", "VARCHAR(255)"),
        ("file_size", "INTEGER"),
        ("mime_type", "VARCHAR(100)"),
        ("updated_at", "DATETIME"),
    ]
    for col, ctype in needed_r:
        if col not in r_cols:
            print(f"Adding {col} to resumes")
            cur.execute(f"ALTER TABLE resumes ADD COLUMN {col} {ctype}")
            
    # Job missing columns
    j_cols = [c[1] for c in cur.execute("PRAGMA table_info(jobs)").fetchall()]
    needed_j = [
        ("tenant_id", "INTEGER DEFAULT 1"),
        ("department", "VARCHAR(100)"),
        ("location", "VARCHAR(100)"),
        ("employment_type", "VARCHAR(50)"),
        ("experience_level", "VARCHAR(50)"),
        ("salary_min", "INTEGER"),
        ("salary_max", "INTEGER"),
        ("is_active", "BOOLEAN DEFAULT 1"),
        ("created_at", "DATETIME"),
        ("updated_at", "DATETIME"),
    ]
    for col, ctype in needed_j:
        if col not in j_cols:
            print(f"Adding {col} to jobs")
            cur.execute(f"ALTER TABLE jobs ADD COLUMN {col} {ctype}")

    con.commit()
    print("Database patched successfully!")
    con.close()

if __name__ == "__main__":
    patch()
