import urllib.request
import os

# Target directory
img_dir = os.path.join(os.path.dirname(__file__), "images")
os.makedirs(img_dir, exist_ok=True)

# Free Unsplash images - hospitality themed (1200px wide for quality)
images = {
    "carousel-banquet.jpg": "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200&q=80",
    "carousel-food.jpg": "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80",
    "carousel-chef.jpg": "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1200&q=80",
    "carousel-waiters.jpg": "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&q=80",
    "carousel-function.jpg": "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80",
    "carousel-hotel-lobby.jpg": "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80",
    "carousel-resort-pool.jpg": "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1200&q=80",
    "carousel-table-setup.jpg": "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1200&q=80",
}

for filename, url in images.items():
    filepath = os.path.join(img_dir, filename)
    if os.path.exists(filepath):
        print(f"Already exists: {filename}")
        continue
    print(f"Downloading {filename}...")
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=30) as resp:
            with open(filepath, "wb") as f:
                f.write(resp.read())
        print(f"  ✓ Saved {filename}")
    except Exception as e:
        print(f"  ✗ Failed: {e}")

print("\nDone!")
