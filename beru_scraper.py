import json
import time

# Mock data to simulate scraping
# In your video, you can show yourself scraping a real site
shadow_data = [
    {"name": "Bellion", "rank": "Grand-Marshal"},
    {"name": "Beru", "rank": "Marshal"},
    {"name": "Igris", "rank": "Marshal"},
    {"name": "Tusk", "rank": "Elite Knight"},
    {"name": "Kamish", "rank": "Dragon Rank"},
    {"name": "Tank", "rank": "Knight Rank"},
    {"name": "Jima", "rank": "Elite Knight"},
    {"name": "Greed", "rank": "General Rank"},
    {"name": "Kaisel", "rank": "Wyvern Rank"},
    {"name": "Iron", "rank": "Knight Rank"}
]

print("[SYSTEM] BERU INITIALIZING EXTRACTION...")
time.sleep(1)

with open('shadow_army.json', 'w') as f:
    json.dump(shadow_data, f, indent=4)

print("[SYSTEM] 10 SHADOW SOULS EXTRACTED TO shadow_army.json")