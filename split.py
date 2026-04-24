import os
import re

base_dir = r"c:\Users\HELLO HOME TECH LTD\Desktop\study file\hum\muduguduconnect\muduguduconnect\public"
index_path = os.path.join(base_dir, "index.html")
css_dir = os.path.join(base_dir, "css")
js_dir = os.path.join(base_dir, "js")

os.makedirs(css_dir, exist_ok=True)
os.makedirs(js_dir, exist_ok=True)

with open(index_path, "r", encoding="utf-8") as f:
    content = f.read()

# Extract CSS
style_match = re.search(r"<style>(.*?)</style>", content, flags=re.DOTALL)
if style_match:
    with open(os.path.join(css_dir, "style.css"), "w", encoding="utf-8") as f:
        f.write(style_match.group(1).strip())
    content = content.replace(style_match.group(0), '<link rel="stylesheet" href="css/style.css">')

# Extract JS
script_match = re.search(r"<script>(.*?)</script>", content, flags=re.DOTALL)
if script_match:
    script_content = script_match.group(1)
    # Split data and app
    # Look for "// STATE"
    parts = re.split(r"// ═══════════════════════════════════════\s*\n// STATE", script_content)
    if len(parts) == 2:
        with open(os.path.join(js_dir, "data.js"), "w", encoding="utf-8") as f:
            f.write(parts[0].strip())
        
        app_js = "// ═══════════════════════════════════════\n// STATE\n" + parts[1].strip()
        with open(os.path.join(js_dir, "app.js"), "w", encoding="utf-8") as f:
            f.write(app_js)
            
        content = content.replace(script_match.group(0), '<script src="js/data.js"></script>\n<script src="js/app.js"></script>')

with open(index_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Split completed successfully.")
