import urllib.request
import ssl
import os

images = {
    "images/banquet-events-ai.jpg": "banquet",
    "images/restaurant-leadership-ai.jpg": "restaurant",
    "images/government-liaison-ai.jpg": "government",
    "images/staff-training-ai.jpg": "training",
    "images/restaurant-management-ai.jpg": "management",
    "images/consultant-main-ai.jpg": "consultant main",
    "images/consultant-about-ai.jpg": "consultant",
    "images/service-banquet-ai.png": "service banquet",
    "images/service-hotel-ai.png": "service hotel",
    "images/service-restaurant-ai.png": "service restaurant",
    "images/hero-bg-ai.png": "hero",
    "images/hero-bg-light-ai.png": "hero light",
    "images/banquet-management-ai.jpg": "banquet management"
}

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

for filepath, seed in images.items():
    print(f"Downloading {filepath}...")
    # Use picsum with a deterministic seed for unique but consistent images
    url = f"https://picsum.photos/seed/{seed.replace(' ', '')}/1200/800"
    
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'})
    
    try:
        with urllib.request.urlopen(req, context=ctx, timeout=10) as response:
            with open(filepath, 'wb') as f:
                f.write(response.read())
        print(f"Successfully downloaded {filepath}")
    except Exception as e:
        print(f"Failed to download {filepath}: {e}")
